"use client";

import React from "react";
import "./skills.css";

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks",
    skills: ["React.js", "Next.js", "React Hooks"],
  },
  {
    title: "CMS",
    skills: ["TYPO3 CMS", "Fluid Templates", "TypoScript"],
  },
  {
    title: "UI & Styling",
    skills: ["Tailwind CSS", "Material UI", "Bootstrap"],
  },
  {
    title: "State Management",
    skills: ["Redux Toolkit", "Zustand", "Context API"],
  },
  {
    title: "API Integration",
    skills: ["REST APIs", "Axios", "PayPal", "Stripe"],
  },
  {
    title: "Performance",
    skills: ["Core Web Vitals", "Lighthouse", "Lazy Loading", "SSR", "SSG"],
  },
  {
    title: "Accessibility",
    skills: ["WCAG 2.2", "Web Accessibility"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Postman", "Vercel", "Figma"],
  },
  {
    title: "AI Tools",
    skills: ["Cursor AI", "GitHub Copilot", "ChatGPT", "Claude AI"],
  },
];

const Skills: React.FC = () => {
  return (
    <section className="skills section" id="skills">
      <h2 className="section_title">Skills</h2>
      <span className="section_subtitle">My technical level</span>

      <div className="skills_container grid">
        {skillCategories.map((category, idx) => (
          <div className="skills_content" key={idx}>
            <h3 className="skills_title">{category.title}</h3>

            <div className="skills_box">
              <div className="skills_group">
                {category.skills.map((skill, sIdx) => (
                  <div className="skills_data" key={sIdx}>
                    <i className="bx bx-badge-check"></i>
                    <div>
                      <h4 className="skills_name">{skill}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
