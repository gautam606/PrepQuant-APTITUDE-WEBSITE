import './Navbar.css'
import prepQuant from "../Assets/PrepQuant.png";
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Features", href: "/#features" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <nav className='navbar'>
      <div className="nav-logo" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <img src={prepQuant} alt="PrepQuant" />
      </div>

      <ul className="nav-menu">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={location.pathname === link.href ? "active" : ""}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div className='login-signup'>
        {user ? (
          <div className="user-info">
            <span className="welcome-text">Hi, {user.name.split(" ")[0]} 👋</span>
            <button className='btn-practice' onClick={() => navigate("/practice")}>Practice</button>
            <button className='btn-logout' onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <>
            <button className='login' onClick={() => navigate("/login")}>Login</button>
            <button className='signup' onClick={() => navigate("/sign")}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
};
