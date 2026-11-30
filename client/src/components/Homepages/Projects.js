import React, { useContext } from 'react'
import { DataContext } from '../context/GlobalContext';
import useSpotlight from "./useSpotlight";
import SpotlightGlow from "./SpotlightGlow";

const ProjectCard = ({ item }) => {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <div className="single-project spotlight-card" ref={ref} onMouseMove={onMouseMove}>
      <SpotlightGlow />
      <div className="single-project-img">
        <img
          src={item.images?.url || 'default-image-url'}
          alt={item.title || "Project Image"}
        />
      </div>
      <div className="single-project-info">
        <h3>{item.title || 'Untitled Project'}</h3>
        <p>{item.description || 'No description available'}</p>
      </div>
    </div>
  );
};

const Projects = () => {
  const state = useContext(DataContext);

  // Defensive programming
  const projects = Array.isArray(state.projects)
    ? state.projects
    : (state.projects ? [state.projects] : []);

  return (
    <div className="main-container">
      <div className="projects">
        <h2 className="title">Projects</h2>

        <div className="projects-center">
          {projects.length === 0 ? (
            <div>No projects found</div>
          ) : (
            projects.map((item) => <ProjectCard key={item._id} item={item} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default Projects
