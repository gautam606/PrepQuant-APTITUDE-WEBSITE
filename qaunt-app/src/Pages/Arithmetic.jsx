import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import prepQuant from "../Components/Assets/PrepQuant.png";
import "./Practice.css";

function Arithmetic({ setIsLoggedIn }) {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();
  const [showResult, setShowResult] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/questions")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
      });
  }, []);

  // ✅ HANDLE ANSWER
  const handleAnswer = (option) => {
    setSelected(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  // ✅ NEXT QUESTION
  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <div className="nav-logo">
          <img src={prepQuant} alt="" />
        </div>

        <div className="practice-buttons">
          <button onClick={() => navigate("/practice")}>Back</button>
          <button
            onClick={() => {
              setIsLoggedIn(false);
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <h1 style={{ textAlign: "center", marginTop: "30px" }}>
        Arithmetic Practice
      </h1>

      {/* ✅ RESULT SCREEN */}
      {showResult ? (
        <div className="question-box">
          <h2>Quiz Completed 🎉</h2>
          <h3>Your Score: {score}</h3>
        </div>
      ) : (
        <div className="question-box">
          <h2>Question {currentQuestion + 1}</h2>

          {/* ✅ SAFE ACCESS */}
          <p>{questions[currentQuestion]?.question}</p>

          <div className="options">
            {questions[currentQuestion]?.options.map((opt, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(opt)}
                style={{
                  backgroundColor:
                    opt === questions[currentQuestion]?.answer
                      ? "green"
                      : selected === opt
                      ? "red"
                      : "",
                  color: "white",
                }}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* ✅ NEXT BUTTON */}
          <button onClick={handleNext} style={{ marginTop: "20px" }}>
            Next
          </button>

          <h3>Score: {score}</h3>
        </div>
      )}
    </>
  );
}

export default Arithmetic;