import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import prepQuant from "../Components/Assets/PrepQuant.png";
import "./PracticeTopics.css";

function PracticeTopics() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const topics = [
    "Problems on Trains",
    "Time and Distance",
    "Height and Distance",
    "Time and Work",
    "Simple Interest",
    "Compound Interest",
    "Profit and Loss",
    "Partnership",
    "Percentage",
    "Problems on Ages",
    "Calendar",
    "Clock",
    "Average",
    "Area",
    "Volume and Surface Area",
    "Permutation and Combination",
    "Numbers",
    "Problems on Numbers",
    "Problems on H.C.F and L.C.M",
    "Decimal Fraction",
    "Simplification",
    "Square Root and Cube Root",
    "Surds and Indices",
    "Ratio and Proportion",
    "Chain Rule",
    "Pipes and Cistern",
    "Boats and Streams",
    "Alligation or Mixture",
    "Logarithm",
    "Races and Games",
    "Stocks and Shares",
    "Probability",
  ];

  return (
    <div className="topics-page">
      <nav className="practice-nav">
        <div className="nav-logo" onClick={() => navigate("/")}>
          <img src={prepQuant} alt="PrepQuant" />
        </div>

        <div className="practice-nav-title">Arithmetic Topics</div>

        <div className="practice-buttons">
          <span className="user-greeting">👋 {user?.name}</span>
          <button onClick={() => navigate("/practice")}>Back</button>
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

      <h1 className="topics-title">Practice Topics</h1>

      <div className="topics-tabs">
        <button className="active">Arithmetic</button>
        <button>Logical Reasoning</button>
        <button>English</button>
        <button>Computer Awareness</button>
      </div>

      <div className="topics-card">
        <div className="topics-header">
          <div className="topic-main-icon">➗</div>
          <div>
            <h2>Arithmetic</h2>
            <p>Choose a topic to practice</p>
          </div>
        </div>

        <div className="topics-grid">
          {topics.map((topic, index) => (
            <div
              className="topic-item"
              key={index}
              onClick={() =>
                navigate(`/practice/arithmetic/${topic.toLowerCase().replaceAll(" ", "-")}`)
              }
            >
              <span>📁</span>
              <p>{topic}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PracticeTopics;