import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import prepQuant from "../Components/Assets/PrepQuant.png";
import "./Practice.css";

const subjects = [
  {
    key: "arithmetic",
    title: "Arithmetic",
    icon: "🔢",
    desc: "Percentages, Profit & Loss, SI/CI, Time & Work, Speed",
    questions: 10,
    color: "#4f46e5",
  },
  {
    key: "logical",
    title: "Logical Reasoning",
    icon: "🧠",
    desc: "Series, Coding-Decoding, Blood Relations, Directions",
    questions: 10,
    color: "#0891b2",
  },
  {
    key: "english",
    title: "English",
    icon: "📝",
    desc: "Grammar, Vocabulary, Synonyms, Antonyms, Idioms",
    questions: 10,
    color: "#059669",
  },
  {
    key: "computer",
    title: "Computer Awareness",
    icon: "💻",
    desc: "Hardware, Software, Networking, OS, Binary",
    questions: 10,
    color: "#dc2626",
  },
];

function Practice() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleNavigation = (key) => {
    switch (key) {
      case "arithmetic":
        navigate("/practice/arithmetic");
        break;

      case "logical":
        navigate("/practice/logical");
        break;

      case "english":
        navigate("/practice/english");
        break;

      case "computer":
        navigate("/practice/computer");
        break;

      default:
        navigate("/practice");
    }
  };

  return (
    <div className="practice-page">
      {/* Navbar */}
      <nav className="practice-nav">
        <div
          className="nav-logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <img src={prepQuant} alt="PrepQuant" />
        </div>

        <div className="practice-nav-title">Practice Dashboard</div>

        <div className="practice-buttons">
          <span className="user-greeting">👋 {user?.name}</span>

          <button onClick={() => navigate("/")}>Home</button>

          <button
            className="logout-btn"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="practice-hero">
        <h1>Choose Your Subject</h1>

        <p>
          Select a topic to start practicing. Each quiz has 10 questions with
          instant feedback.
        </p>
      </div>

      {/* Subject Cards */}
      <div className="subjects-container">
        {subjects.map((sub) => (
          <div
            key={sub.key}
            className="subject-card"
            style={{ "--card-color": sub.color }}
            onClick={() => handleNavigation(sub.key)}
          >
            <div className="card-icon">{sub.icon}</div>

            <h3>{sub.title}</h3>

            <p>{sub.desc}</p>

            <div className="card-footer">
              <span>{sub.questions} Questions</span>

              <button>Start →</button>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="practice-stats">
        <div className="stat-card">
          <span>40</span>
          <p>Total Questions</p>
        </div>

        <div className="stat-card">
          <span>4</span>
          <p>Subjects</p>
        </div>

        <div className="stat-card">
          <span>∞</span>
          <p>Attempts</p>
        </div>
      </div>
    </div>
  );
}

export default Practice;