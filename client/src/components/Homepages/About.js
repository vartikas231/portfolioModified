import React, { useContext } from "react";
import { DataContext } from "../context/GlobalContext";
import useSpotlight from "./useSpotlight";
import SpotlightGlow from "./SpotlightGlow";

const AboutCard = ({ text }) => {
  const { ref, onMouseMove } = useSpotlight();

  return (
    <div className="about-info spotlight-card" ref={ref} onMouseMove={onMouseMove}>
      <SpotlightGlow />
      <p>{text}</p>
    </div>
  );
};

const About = () => {
  const state = useContext(DataContext);
  const [about] = state.about;

  return (
    <div className="main-container">
      <div className="about">
        <h2 className="title">About</h2>

        {about.map((item) => (
          <AboutCard key={item._id} text={item.about} />
        ))}
      </div>
    </div>
  );
};

export default About;
