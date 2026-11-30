import React, { useContext } from "react";
import { DataContext } from "../context/GlobalContext";
import useSpotlight from "./useSpotlight";
import SpotlightGlow from "./SpotlightGlow";
import "./Education.css";

const EducationItem = ({ index, text }) => {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <div className="single-education spotlight-card" ref={ref} onMouseMove={onMouseMove}>
      <SpotlightGlow />
      <div className="education-indicator">{String(index + 1).padStart(2, '0')}</div>
      <div className="education-content">
        <div className="education-header">
          <span className="education-title">{text}</span>
        </div>
      </div>
    </div>
  );
};

const Education = () => {
  const state = useContext(DataContext);
  const [education] = state.education;

  return (
    <div className="main-container">
      <div className="education">
        <div className="education-center">
          {education.map((item, index) => (
            <EducationItem key={item._id} index={index} text={item.education} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;
