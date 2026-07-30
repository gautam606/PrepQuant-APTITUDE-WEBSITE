import { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import prepQuant from "../Components/Assets/PrepQuant.png";
import axios from "axios";
import "./QuizPage.css";

const subjectMeta = {
  arithmetic: { title: "Arithmetic", icon: "🔢", color: "#4f46e5" },
  logical: { title: "Logical Reasoning", icon: "🧠", color: "#0891b2" },
  english: { title: "English", icon: "📝", color: "#059669" },
  computer: { title: "Computer Science", icon: "💻", color: "#dc2626" },
};

function QuizPage() {
  const params = useParams();
  const navigate = useNavigate();
  const { getToken, logout } = useAuth();

  // subject = arithmetic/logical/english/computer
  // section = for logical/computer (e.g. dsa, networking)
  // topic = the actual topic slug
  const subject = params.subject || params["*"]?.split("/")[0];
  const section = params.section;
  const topic = params.topic;

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const meta = subjectMeta[subject] || { title: subject, icon: "📚", color: "#1a2e9f" };
  const topicLabel = topic?.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const backPath = section
    ? `/practice/${subject}`
    : `/practice/${subject}`;

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      setError("");
      try {
        const token = getToken();
        const url = section
          ? `http://localhost:5001/questions/${subject}/${section}/${topic}`
          : `http://localhost:5001/questions/${subject}/${topic}`;
        const { data } = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setQuestions(data);
        setLoading(false);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate("/login");
        } else {
          setError("Questions not available yet for this topic. Coming soon!");
          setLoading(false);
        }
      }
    };
    fetchQuestions();
  }, [subject, section, topic]);

  const handleNext = useCallback(() => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
      setTimeLeft(30);
    } else {
      setShowResult(true);
    }
  }, [current, questions.length]);

  useEffect(() => {
    if (showResult || loading || answered || questions.length === 0) return;
    if (timeLeft === 0) { handleNext(); return; }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, showResult, loading, answered, handleNext, questions.length]);

  const handleAnswer = (opt) => {
    if (answered) return;
    setSelected(opt);
    setAnswered(true);
    if (opt === questions[current]?.answer) setScore((s) => s + 1);
  };

  const getOptionClass = (opt) => {
    if (!answered) return "option-btn";
    if (opt === questions[current]?.answer) return "option-btn correct";
    if (opt === selected) return "option-btn wrong";
    return "option-btn";
  };

  const percentage = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const getGrade = () => {
    if (percentage >= 80) return { label: "Excellent! 🏆", color: "#059669" };
    if (percentage >= 60) return { label: "Good Job! 👍", color: "#0891b2" };
    if (percentage >= 40) return { label: "Keep Practicing! 💪", color: "#d97706" };
    return { label: "Needs Improvement 📚", color: "#dc2626" };
  };

  const resetQuiz = () => {
    setCurrent(0); setScore(0); setSelected(null);
    setAnswered(false); setShowResult(false); setTimeLeft(30);
    // re-fetch for new random set
    setLoading(true);
    const token = getToken();
    const url = section
      ? `http://localhost:5001/questions/${subject}/${section}/${topic}`
      : `http://localhost:5001/questions/${subject}/${topic}`;
    axios.get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(({ data }) => { setQuestions(data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  if (loading) return (
    <div className="quiz-loading">
      <div className="spinner"></div>
      <p>Loading questions...</p>
    </div>
  );

  if (error) return (
    <div className="quiz-loading">
      <div className="error-box">
        <span>🚧</span>
        <p>{error}</p>
        <button onClick={() => navigate(backPath)} className="quiz-back-btn">← Back to Topics</button>
      </div>
    </div>
  );

  return (
    <div className="quiz-page">
      <nav className="practice-nav">
        <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          <img src={prepQuant} alt="PrepQuant" />
        </div>
        <div className="practice-nav-title">{meta.icon} {topicLabel}</div>
        <div className="practice-buttons">
          <button onClick={() => navigate(backPath)}>← Back</button>
          <button className="logout-btn" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
        </div>
      </nav>

      <div className="quiz-container">
        {showResult ? (
          <div className="result-card">
            <div className="result-icon">{meta.icon}</div>
            <h2>Quiz Completed!</h2>
            <p className="result-topic">{topicLabel}</p>
            <div className="score-circle" style={{ borderColor: getGrade().color }}>
              <span className="score-num">{score}</span>
              <span className="score-total">/{questions.length}</span>
            </div>
            <h3 style={{ color: getGrade().color }}>{getGrade().label}</h3>
            <p className="score-percent">{percentage}% Correct</p>
            <div className="result-breakdown">
              <div className="breakdown-item correct-item">
                <span>✅ Correct</span>
                <strong>{score}</strong>
              </div>
              <div className="breakdown-item wrong-item">
                <span>❌ Wrong</span>
                <strong>{questions.length - score}</strong>
              </div>
            </div>
            <div className="result-actions">
              <button className="btn-retry" onClick={resetQuiz}>🔄 New Questions</button>
              <button className="btn-back" onClick={() => navigate(backPath)}>📚 All Topics</button>
              <button className="btn-back" onClick={() => navigate("/practice")}>🏠 Dashboard</button>
            </div>
          </div>
        ) : (
          <div className="quiz-card">
            <div className="quiz-header">
              <span className="question-count">Question {current + 1} of {questions.length}</span>
              <div className={`timer ${timeLeft <= 10 ? "timer-warning" : ""}`}>⏱ {timeLeft}s</div>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(current / questions.length) * 100}%`, background: meta.color }} />
            </div>
            <div className="score-badge">Score: {score}</div>
            <div className="question-text">
              <span className="q-number">Q{current + 1}.</span>
              {questions[current]?.question}
            </div>
            <div className="options-grid">
              {questions[current]?.options.map((opt, i) => (
                <button key={i} className={getOptionClass(opt)} onClick={() => handleAnswer(opt)} disabled={answered}>
                  <span className="opt-label">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              ))}
            </div>
            {answered && (
              <div className={`answer-feedback ${selected === questions[current]?.answer ? "feedback-correct" : "feedback-wrong"}`}>
                {selected === questions[current]?.answer
                  ? "✅ Correct!"
                  : `❌ Wrong! Correct answer: ${questions[current]?.answer}`}
              </div>
            )}
            <button className="next-btn" onClick={handleNext} disabled={!answered} style={{ background: answered ? meta.color : "#ccc" }}>
              {current === questions.length - 1 ? "Finish Quiz 🎉" : "Next Question →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizPage;
