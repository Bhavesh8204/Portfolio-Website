import React from "react";
import "./work.css";
import Works from "./Works";

const Work: React.FC = () => {
  return (
    <section className="work section" id="portfolio">
      <h2 className="section_title">Projects</h2>
      <span className="section_subtitle">Featured &amp; recent works</span>

      <Works />
    </section>
  );
};

export default Work;
