import React, { useContext, useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import { scroller } from "react-scroll";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUser,
  faGraduationCap,
  faClock,
  faCode,
  faEnvelope,
  faLock,
  faSignInAlt,
  faSignOutAlt,
  faBars,
  faXmark,
  faLayerGroup
} from '@fortawesome/free-solid-svg-icons';
import { DataContext } from "../context/GlobalContext";

const Navbar = () => {
  const state = useContext(DataContext);
  const [isLogin, setIsLogin] = state.isLogin;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToElement = (elementId) => {
    scroller.scrollTo(elementId, {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
      offset: -70,
    });
    setIsMenuOpen(false);
  };

  const logOutSubmit = () => {
    localStorage.clear();
    setIsLogin(false);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => scrollToElement("home")}>
          Vartika Sharma
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
        </button>

        <ul className={`navbar-links ${isMenuOpen ? "open" : ""}`}>
          <li>
            <Link to="/" onClick={() => scrollToElement('about')}>
              <FontAwesomeIcon icon={faUser} />
              <span>About</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={() => scrollToElement('skills')}>
              <FontAwesomeIcon icon={faLayerGroup} />
              <span>Skills</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={() => scrollToElement('education')}>
              <FontAwesomeIcon icon={faGraduationCap} />
              <span>Education</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={() => scrollToElement('experience')}>
              <FontAwesomeIcon icon={faClock} />
              <span>Experience</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={() => scrollToElement('projects')}>
              <FontAwesomeIcon icon={faCode} />
              <span>Projects</span>
            </Link>
          </li>
          <li>
            <Link to="/" onClick={() => scrollToElement('contact')}>
              <FontAwesomeIcon icon={faEnvelope} />
              <span>Contact</span>
            </Link>
          </li>

          <li className="navbar-divider" aria-hidden="true"></li>

          <li className="icon-button" onClick={logOutSubmit}>
            <Link to={isLogin ? "/" : "/login"}>
              <FontAwesomeIcon icon={isLogin ? faSignOutAlt : faSignInAlt} />
              <span>{isLogin ? "Logout" : "Login"}</span>
            </Link>
          </li>

          {isLogin && (
            <li className="icon-button">
              <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
                <FontAwesomeIcon icon={faLock} />
                <span>Admin</span>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;