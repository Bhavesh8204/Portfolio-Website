"use client";

import React, { useEffect, useState } from "react";
import { Project, projectsData, projectsNav } from "./Data";
import WorksItems from "./WorksItems";

const Works: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter(
          (project) => project.category.toLowerCase() === selectedCategory,
        );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };

    if (activeProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  return (
    <div>
      <div className="work_filter" role="tablist" aria-label="Filter projects">
        {projectsNav.map((navItem) => (
          <button
            type="button"
            key={navItem.name}
            onClick={() => setSelectedCategory(navItem.name)}
            className={`${
              selectedCategory === navItem.name ? "active-work" : ""
            } work_item`}
          >
            {navItem.label}
          </button>
        ))}
      </div>

      <div className="work_container grid">
        {filteredProjects.map((proj) => (
          <WorksItems
            item={proj}
            key={proj.id}
            onClick={() => setActiveProject(proj)}
          />
        ))}
      </div>

      {activeProject && (
        <div
          className="work_modal active-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="work_modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="work_modal-close"
              aria-label="Close project details"
            >
              <i className="uil uil-times"></i>
            </button>

            <h3 className="work_modal-title" id="project-modal-title">
              {activeProject.title}
            </h3>
            <p className="work_modal-subtitle">{activeProject.subtitle}</p>
            <p className="work_modal-description">
              {activeProject.description}
            </p>

            <h4 className="work_modal-section-heading">My Contribution</h4>
            <ul className="work_modal-list grid">
              {activeProject.achievements.map((ach, idx) => (
                <li className="work_modal-item" key={idx}>
                  <i className="bx bx-check-circle work_modal-icon"></i>
                  <p className="work_modal-text">{ach}</p>
                </li>
              ))}
            </ul>

            <div className="work_modal-tech">
              {activeProject.techStack.map((tech, idx) => (
                <span className="work_modal-badge" key={idx}>
                  {tech}
                </span>
              ))}
            </div>

            {activeProject.link !== "#" && (
              <a
                href={activeProject.link}
                target="_blank"
                rel="noreferrer"
                className="button button-flex work_modal-button"
              >
                Visit Live Site
                <i className="uil uil-external-link-alt button_icon"></i>
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Works;
