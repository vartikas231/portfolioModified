import React, { useContext } from 'react';
import { DataContext } from "../context/GlobalContext";
import useSpotlight from "./useSpotlight";
import SpotlightGlow from "./SpotlightGlow";

const ExperienceCard = ({ role, company, duration, link, description, skillsUsed, achievements }) => {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <div className="single-experience spotlight-card" ref={ref} onMouseMove={onMouseMove}>
      <SpotlightGlow />
      <div className="experience-date">{duration}</div>
      <div className="experience-main">
        <div className="experience-header">
          <div className="role">{role}</div>
          <div className="company">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="company-link">
                {company}
                <i className="fas fa-external-link-alt"></i>
              </a>
            ) : (
              company
            )}
          </div>
        </div>
        <div className="experience-content">
          <p>{description}</p>
        </div>
        <div className="skills-used">
          {skillsUsed.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))}
        </div>
        <ul className="achievements">
          {achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Experience = () => {
  const state = useContext(DataContext);
  const [experiences] = state.experience;

  // Check if experiences is an array and has items
  if (!Array.isArray(experiences) || experiences.length === 0) {
    return (
      <div className="main-container">
        <p>No experiences found.</p>
      </div>
    );
  }

  return (
    <div className="main-container">
      <div className="experience">
        <div className="experience-center">
          {experiences.map(({ _id, role, company, duration, link, description, skillsUsed, achievements }) => (
            <ExperienceCard
              key={_id}
              role={role}
              company={company}
              duration={duration}
              link={link}
              description={description}
              skillsUsed={skillsUsed}
              achievements={achievements}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
