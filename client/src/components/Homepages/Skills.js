import React, { useContext } from "react";
import { DataContext } from "../context/GlobalContext";

const Skills = () => {
  const state = useContext(DataContext);
  const [skills] = state.skills;

  if (!Array.isArray(skills) || skills.length === 0) {
    return null;
  }

  return (
    <div className="main-container">
      <div className="skills">
        <h2 className="title">Skills</h2>
        <div className="skills-center">
          {skills.map((item) => (
            <div className="skill-category" key={item._id}>
              <h3 className="skill-category-title">{item.category}</h3>
              <div className="skill-tags">
                {item.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
