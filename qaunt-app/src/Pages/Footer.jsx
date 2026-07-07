import './Footer.css'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

export const Footer = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <section className="cta-section">
      <div className="cta-overlay">
        <div className="cta-content">
          <span className="cta-badge">🚀 Ready to Begin?</span>
          <h2>Start your <span>Aptitude Journey</span> today</h2>
          <p>Join 10,000+ students who are already preparing smarter with PrepQuant.</p>
          <div className="cta-actions">
            <button className="cta-btn" onClick={() => navigate(user ? "/practice" : "/sign")}>
              {user ? "Go to Practice →" : "Sign Up Free →"}
            </button>
            {!user && (
              <button className="cta-btn-outline" onClick={() => navigate("/login")}>
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
