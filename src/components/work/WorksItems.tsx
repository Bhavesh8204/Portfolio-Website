import Image from "next/image";
import React from "react";
import { Project } from "./Data";

interface WorkItemProps {
  item: Project;
  onClick: () => void;
}

const WorksItems: React.FC<WorkItemProps> = ({ item, onClick }) => {
  return (
    <article className="work_card">
      <div className="work_img-wrapper" onClick={onClick}>
        <Image src={item.image} alt={item.title} className="work_img" />
      </div>

      <div className="work_card-body">
        <span className="work_subtitle">{item.subtitle}</span>
        <h3 className="work_title">{item.title}</h3>

        <p className="work_description">{item.description}</p>

        <p className="work_contribution">
          <strong>Contribution:</strong> {item.contribution}
        </p>

        <div className="work_tech">
          {item.techStack.map((tech, idx) => (
            <span className="work_badge" key={idx}>
              {tech}
            </span>
          ))}
        </div>

        <div className="work_actions">
          <button type="button" className="work_button" onClick={onClick}>
            View Details{" "}
            <i className="bx bx-right-arrow-alt work_button-icon"></i>
          </button>

          {item.link !== "#" && (
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="work_live-link"
            >
              Live Site <i className="uil uil-external-link-alt"></i>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default WorksItems;
