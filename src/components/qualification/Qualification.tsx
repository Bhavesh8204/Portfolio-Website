"use client";

import React, { useState } from "react";
import "./qualification.css";

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  date: string;
  achievements: string[];
}

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  date: string;
  description: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "Front-End Developer",
    company: "NITSAN Technologies",
    location: "Bhavnagar, India",
    date: "August 2026 – Present",
    achievements: [
      "Maintain and enhance TYPO3-powered websites, improving frontend functionality, usability, and performance.",
      "Develop custom TYPO3 content elements, page templates, and reusable layouts.",
      "Create frontend templates using Fluid, TypoScript, and TYPO3 Site Configuration.",
      "Optimize website performance, page loading speed, and Core Web Vitals.",
      "Implement accessibility improvements following WCAG guidelines.",
      "Troubleshoot frontend issues and maintain consistent responsive layouts across devices and browsers.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Creative Hustlers",
    location: "Ahmedabad, India",
    date: "Mar 2024 – Jul 2026",
    achievements: [
      "Engineered and delivered production web applications using React.js, Next.js, and TypeScript.",
      "Optimized page load performance through code splitting, lazy loading, and Next.js SSR/SSG strategies.",
      "Built a reusable UI component library with Tailwind CSS, Material UI, and Bootstrap to streamline feature development.",
      "Converted Figma mockups into pixel-accurate, cross-browser-compatible responsive interfaces.",
      "Integrated RESTful APIs with Axios and managed state using Redux Toolkit and Zustand.",
      "Improved application scalability by architecting modular, maintainable front-end codebases following best practices.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    company: "TOPS Infosolutions Pvt Ltd",
    location: "Ahmedabad, India",
    date: "Jan 2023 – Mar 2024",
    achievements: [
      "Built front-end web applications and reusable UI components with React.js during an intensive internship.",
      "Integrated RESTful APIs enabling seamless frontend-backend data communication.",
      "Built responsive, mobile-first UI components compatible across major browsers and screen sizes.",
      "Deployed projects on Vercel using Git and GitHub and resolved front-end bugs to improve usability.",
    ],
  },
];

const education: EducationItem[] = [
  {
    degree: "Bachelor of Commerce (B.Com)",
    institution: "The Maharaja Sayajirao University of Baroda",
    location: "Vadodara, India",
    date: "2022",
    description: "",
  },
];

const Qualification: React.FC = () => {
  const [toggleState, setToggleState] = useState<number>(2); // Default to Experience tab

  const toggleTab = (index: number) => {
    setToggleState(index);
  };

  return (
    <section className="qualification section" id="experience">
      <h2 className="section_title">Experience</h2>
      <span className="section_subtitle">My professional journey</span>

      <div className="qualification_container">
        <div className="qualification_tabs">
          <div
            className={
              toggleState === 2
                ? "qualification_button qualification_active button--flex"
                : "qualification_button button--flex"
            }
            onClick={() => toggleTab(2)}
          >
            <i className="uil uil-briefcase-alt qualification_icon"></i>
            Experience
          </div>

          <div
            className={
              toggleState === 1
                ? "qualification_button qualification_active button--flex"
                : "qualification_button button--flex"
            }
            onClick={() => toggleTab(1)}
          >
            <i className="uil uil-graduation-cap qualification_icon"></i>
            Education
          </div>
        </div>

        <div className="qualification_sections">
          {/* EXPERIENCE CONTENT */}
          <div
            className={
              toggleState === 2
                ? "qualification_content qualification_content-active"
                : "qualification_content"
            }
          >
            <div className="qualification_timeline">
              {experiences.map((item, index) => (
                <div className="qualification_item" key={index}>
                  <div className="qualification_marker">
                    <span className="qualification_dot"></span>
                    {index !== experiences.length - 1 && (
                      <span className="qualification_line"></span>
                    )}
                  </div>
                  <div className="qualification_card">
                    <span className="qualification_date">{item.date}</span>
                    <h3 className="qualification_card-title">{item.role}</h3>
                    <h4 className="qualification_card-company">
                      {item.company}{" "}
                      <span className="qualification_location">
                        • {item.location}
                      </span>
                    </h4>
                    <ul className="qualification_card-bullets">
                      {item.achievements.map((ach, aIdx) => (
                        <li key={aIdx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EDUCATION CONTENT */}
          <div
            className={
              toggleState === 1
                ? "qualification_content qualification_content-active"
                : "qualification_content"
            }
          >
            <div className="qualification_timeline">
              {education.map((item, index) => (
                <div className="qualification_item" key={index}>
                  <div className="qualification_marker">
                    <span className="qualification_dot"></span>
                    {index !== education.length - 1 && (
                      <span className="qualification_line"></span>
                    )}
                  </div>
                  <div className="qualification_card">
                    <span className="qualification_date">{item.date}</span>
                    <h3 className="qualification_card-title">{item.degree}</h3>
                    <h4 className="qualification_card-company">
                      {item.institution}{" "}
                      <span className="qualification_location">
                        • {item.location}
                      </span>
                    </h4>
                    {item.description && (
                      <p className="qualification_card-desc">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Qualification;
