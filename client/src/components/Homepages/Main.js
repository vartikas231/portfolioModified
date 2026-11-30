import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Achievements from "./Experience";

import React, { useContext } from "react";
import { Element } from "react-scroll";

import Footer from "./Footer";
import Education from "./Education";
import Reveal from "./Reveal";
import Sidebar from "./Sidebar";
import CursorGlow from "./CursorGlow";
import { DataContext } from "../context/GlobalContext";

const SECTION_COMPONENTS = {
  about: About,
  skills: Skills,
  education: Education,
  experience: Achievements,
  projects: Projects,
};

const DEFAULT_ORDER = ["about", "skills", "education", "experience", "projects"];

const Main = () => {
  const state = useContext(DataContext);
  const [layout] = state.layout;

  const order = Array.isArray(layout) && layout.length > 0 ? layout : DEFAULT_ORDER;

  return (
    <div className="site-layout">
      <CursorGlow />
      <Sidebar order={order} />

      <div className="content-column">
        {order.map((key) => {
          const SectionComponent = SECTION_COMPONENTS[key];
          if (!SectionComponent) return null;
          return (
            <Element name={key} id={key} key={key} className="page-section">
              <Reveal>
                <SectionComponent />
              </Reveal>
            </Element>
          );
        })}

        <Footer />
      </div>
    </div>
  );
};

export default Main;
