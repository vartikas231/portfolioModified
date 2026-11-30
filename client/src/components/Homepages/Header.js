import React from "react";
import "../../App.css";

const Header = () => {
  return (
    <React.Fragment>
      <div className="header">
        <div className="animated-background"></div>
        <div className="fullname">
          <span className="prompt">$ whoami</span>
          <h1>Vartika Sharma</h1>
        </div>
        <div className="cv">
          <span>
            <b>CV:</b>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" download>
              <i className="fas fa-file-pdf"></i>
            </a>
          </span>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Header;
