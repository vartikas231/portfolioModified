import React, { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { scroller } from "react-scroll";
import Typewriter from "typewriter-effect";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import "./Sidebar.css";
import { DataContext } from "../context/GlobalContext";

const SECTION_LABELS = {
  about: "About",
  skills: "Skills",
  education: "Education",
  experience: "Experience",
  projects: "Projects",
};

const Sidebar = ({ order }) => {
  const state = useContext(DataContext);
  const [isLogin, setIsLogin] = state.isLogin;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(order[0]);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const observerRef = useRef(null);

  useEffect(() => {
    const targets = order
      .map((key) => document.getElementById(key))
      .filter(Boolean);

    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    targets.forEach((el) => observerRef.current.observe(el));

    return () => observerRef.current && observerRef.current.disconnect();
  }, [order]);

  const scrollToElement = (elementId) => {
    scroller.scrollTo(elementId, {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
      offset: -20,
    });
    setIsMenuOpen(false);
  };

  const logOutSubmit = () => {
    localStorage.clear();
    setIsLogin(false);
    setIsMenuOpen(false);
  };

  return (
    <header className="sidebar">
      <div className="sidebar-mobile-bar">
        <Link to="/" className="sidebar-logo" onClick={() => scrollToElement(order[0])}>
          Vartika Sharma
        </Link>
        <button
          className="sidebar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
        </button>
      </div>

      <div className={`sidebar-inner ${isMenuOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <div className="sidebar-intro">
            <span className="prompt">$ whoami</span>
            <h1 className="sidebar-name">
              {prefersReducedMotion ? (
                "Vartika Sharma"
              ) : (
                <Typewriter
                  options={{
                    strings: ["Vartika Sharma"],
                    autoStart: true,
                    loop: true,
                    delay: 70,
                    deleteSpeed: 50,
                    cursor: "_",
                  }}
                />
              )}
            </h1>
            <p className="sidebar-tagline">
              Software Engineer building backend &amp; full-stack systems.
            </p>
            <div className="sidebar-cv-row">
              <a href="/resume.pdf" target="_blank" rel="noreferrer" download className="sidebar-resume-link">
                View Résumé
              </a>
              <a
                href="https://github.com/vartikas231"
                target="_blank"
                rel="noopener noreferrer"
                className="sidebar-github-link"
                aria-label="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>

          <nav>
            <ul className="sidebar-nav-list">
              {order.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    className={`sidebar-nav-link ${activeSection === key ? "active" : ""}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToElement(key);
                    }}
                  >
                    <span className="nav-indicator"></span>
                    <span className="nav-text">{SECTION_LABELS[key] || key}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-social-links">
            <a
              href="mailto:vartikasharma592@gmail.com"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
            <a
              href="https://wa.me/917018753282"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/vartika-sharma-b41670204/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>

          <div className="sidebar-utility-links">
            <span onClick={logOutSubmit}>
              <Link to={isLogin ? "/" : "/login"}>{isLogin ? "Logout" : "Login"}</Link>
            </span>
            {isLogin && (
              <Link to="/admin" onClick={() => setIsMenuOpen(false)}>Admin</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Sidebar;
