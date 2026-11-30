import React, { useContext } from "react";
import { DataContext } from "../context/GlobalContext";
import useSpotlight from "./useSpotlight";
import SpotlightGlow from "./SpotlightGlow";

const SkillCategory = ({ category, skills }) => {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <div className="skill-category spotlight-card" ref={ref} onMouseMove={onMouseMove}>
      <SpotlightGlow />
      <h3 className="skill-category-title">{category}</h3>
      <div className="skill-tags">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const state = useContext(DataContext);
  const [skills] = state.skills;

  if (!Array.isArray(skills) || skills.length === 0) {
    return null;
  }

  return (
    <div className="main-container">
      <div className="skills">
        <div className="skills-center">
          {skills.map((item) => (
            <SkillCategory key={item._id} category={item.category} skills={item.skills} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
