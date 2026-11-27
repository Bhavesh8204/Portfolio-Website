import React from "react";
import "./performance.css";

interface FocusArea {
  icon: string;
  title: string;
  description: string;
}

const focusAreas: FocusArea[] = [
  {
    icon: "bx bx-tachometer",
    title: "Website Performance Optimization",
    description:
      "Streamlining assets, rendering paths, and critical styles to deliver fast, smooth page loads.",
  },
  {
    icon: "bx bx-pulse",
    title: "Core Web Vitals",
    description:
      "Improving LCP, INP, and CLS metrics for responsive, layout-stable user experiences.",
  },
  {
    icon: "bx bx-bar-chart-alt-2",
    title: "Lighthouse",
    description:
      "Auditing performance, accessibility, SEO, and best-practice scores across desktop and mobile.",
  },
  {
    icon: "bx bx-universal-access",
    title: "WCAG 2.2",
    description:
      "Implementing semantic markup, keyboard navigation, color contrast, and ARIA patterns.",
  },
  {
    icon: "bx bx-devices",
    title: "Responsive Design",
    description:
      "Crafting fluid, mobile-first layouts that adapt cleanly across phones, tablets, and desktops.",
  },
  {
    icon: "bx bx-globe",
    title: "Cross-Browser Compatibility",
    description:
      "Ensuring consistent behavior and visual fidelity across Chrome, Firefox, Safari, and Edge.",
  },
  {
    icon: "bx bx-loader-circle",
    title: "Lazy Loading",
    description:
      "Deferring offscreen images, media, and heavy modules to reduce initial payload size.",
  },
  {
    icon: "bx bx-git-branch",
    title: "Code Splitting",
    description:
      "Breaking application bundles into route- and component-level chunks for faster startup.",
  },
];

const PerformanceAccessibility: React.FC = () => {
  return (
    <section className="performance section" id="performance">
      <h2 className="section_title">Performance &amp; Accessibility</h2>
      <span className="section_subtitle">
        Engineering fast, inclusive web experiences
      </span>

      <div className="performance_container grid">
        {focusAreas.map((item, idx) => (
          <div className="performance_card" key={idx}>
            <div className="performance_icon-wrap">
              <i className={`${item.icon} performance_icon`}></i>
            </div>
            <h3 className="performance_title">{item.title}</h3>
            <p className="performance_description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PerformanceAccessibility;

