import Header from "./Header";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";
import Achievements from "./Experience";

import React, { useContext } from "react";
import { Element } from "react-scroll";

import Footer from "./Footer";
import Education from "./Education";
import { DataContext } from "../context/GlobalContext";

const SECTION_COMPONENTS = {
  about: About,
  skills: Skills,
  education: Education,
  experience: Achievements,
  projects: Projects,
  contact: Contact,
};

const DEFAULT_ORDER = ["about", "skills", "education", "experience", "projects", "contact"];

const Main = () => {
  const state = useContext(DataContext);
  const [layout] = state.layout;

  const order = Array.isArray(layout) && layout.length > 0 ? layout : DEFAULT_ORDER;

  return (
    <div>
      <Element name="home">
        <Header />
      </Element>

      {order.map((key) => {
        const SectionComponent = SECTION_COMPONENTS[key];
        if (!SectionComponent) return null;
        return (
          <Element name={key} key={key}>
            <SectionComponent />
          </Element>
        );
      })}

      <Footer />
    </div>
  );
};

export default Main;
