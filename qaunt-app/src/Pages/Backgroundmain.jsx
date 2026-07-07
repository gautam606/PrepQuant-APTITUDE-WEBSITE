import './Backgroundmain.css'
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export const Backgroundmain = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleClick = () => {
    navigate(user ? "/practice" : "/login");
  };

  return (
    <div className="background-container">
      <div className="content">
        <div className="hero-badge">🎯 #1 Aptitude Preparation Platform</div>
        <h1><span className='highlight'>Crack every question</span>,<br />conquer every exam.</h1>
        <p className="hero-sub">Practice 500+ questions across Arithmetic, Logical Reasoning, English & Computer Awareness</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={handleClick}>
            {user ? "Continue Practice →" : "Get Started Free →"}
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
            Learn More
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span>500+</span><p>Questions</p></div>
          <div className="stat"><span>4</span><p>Subjects</p></div>
          <div className="stat"><span>10K+</span><p>Students</p></div>
        </div>
      </div>
    </div>
  );
};
