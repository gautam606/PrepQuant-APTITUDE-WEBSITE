import './Contact.css'

export const Contact = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>PrepQuant</h3>
          <p>Your #1 aptitude preparation platform for campus placements.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#about">About</a></li>
            <li><a href="/practice">Practice</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Subjects</h4>
          <ul>
            <li><a href="/practice/arithmetic">Arithmetic</a></li>
            <li><a href="/practice/logical">Logical Reasoning</a></li>
            <li><a href="/practice/english">English</a></li>
            <li><a href="/practice/computer">Computer Awareness</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 PrepQuant. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
