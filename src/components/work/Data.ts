import { StaticImageData } from "next/image";
import AccesstiveImg from "../../assets/accesstive.jpg";
import AICoach from "../../assets/ai_coach.png";
import T3PlanetImg from "../../assets/t3planet.jpg";
import Work1 from "../../assets/work1.png";
import Work2 from "../../assets/work2.png";
import Work3 from "../../assets/work3.png";
import Work4 from "../../assets/work4.png";

export interface Project {
  id: number;
  image: StaticImageData;
  title: string;
  category: string;
  link: string;
  subtitle: string;
  description: string;
  contribution: string;
  achievements: string[];
  techStack: string[];
}

export interface NavItem {
  name: string;
  label: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    image: AccesstiveImg,
    title: "Accesstive",
    category: "typo3",
    link: "https://accesstive.com/",
    subtitle: "Accessibility Compliance Platform",
    description:
      "Multilingual English/German accessibility compliance platform that monitors and audits websites against WCAG 2.2, EAA, and BFSG standards.",
    contribution:
      "Developed and maintained custom TYPO3 content elements, Fluid templates, and frontend pages while improving performance and accessibility.",
    achievements: [
      "Developed and maintained TYPO3 content elements and frontend pages for a multilingual English/German accessibility compliance platform.",
      "Built reusable Fluid templates, TypoScript configurations, and responsive layouts across devices and browsers.",
      "Delivered frontend performance and WCAG 2.2 accessibility enhancements to keep the platform fast and inclusive.",
    ],
    techStack: [
      "TYPO3 CMS",
      "Fluid Templates",
      "TypoScript",
      "HTML5",
      "CSS3",
      "JavaScript",
      "WCAG 2.2",
    ],
  },
  {
    id: 2,
    image: T3PlanetImg,
    title: "T3Planet",
    category: "typo3",
    link: "https://t3planet.de/",
    subtitle: "TYPO3 Templates, Extensions & AI Shop",
    description:
      "Multilingual online shop and marketplace offering TYPO3 CMS templates, extensions, and AI-powered products.",
    contribution:
      "Built and maintained TYPO3 content elements and storefront frontend pages with a focus on speed, responsive layouts, and accessibility.",
    achievements: [
      "Developed and maintained TYPO3 content elements and frontend pages for a multilingual online shop offering TYPO3 templates, extensions, and AI products.",
      "Implemented responsive layouts using Fluid Templates and TypoScript for consistent presentation across browsers.",
      "Improved frontend performance, cross-browser consistency, and website accessibility across storefront pages.",
    ],
    techStack: [
      "TYPO3 CMS",
      "Fluid Templates",
      "TypoScript",
      "TYPO3 Site Config",
      "JavaScript",
      "CSS3",
      "Web Accessibility",
    ],
  },
  {
    id: 3,
    image: Work2,
    title: "PROP971",
    category: "next.js",
    link: "https://www.prop971.com/",
    subtitle: "UAE Real Estate Platform",
    description:
      "Off-plan and investment property discovery platform covering Dubai and Abu Dhabi with project listings, media galleries, and pricing.",
    contribution:
      "Developed the complete front end, multi-criteria property search filters, Figma-to-code interfaces, and live API integrations.",
    achievements: [
      "Developed the complete front end for an off-plan and investment property platform covering Dubai and Abu Dhabi: project and property listings, detail pages, media galleries, and pricing.",
      "Built advanced search filters by property type, developer, price, handover date, status, city, district, size, and amenities.",
      "Converted Figma designs into responsive, cross-browser interfaces and integrated APIs for live project and property data.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Hooks",
      "REST APIs",
      "Figma",
    ],
  },
  {
    id: 4,
    image: Work3,
    title: "SmartBallot",
    category: "next.js",
    link: "#",
    subtitle: "Election Management Platform",
    description:
      "Election management platform for organizations and institutions that organizes voters across polling-unit, ward, LGA, and state groups.",
    contribution:
      "Built Admin and Vendor portal modules from scratch with Material UI, Redux Toolkit state management, and SSR optimizations.",
    achievements: [
      "Built the Admin and Vendor portal modules from scratch covering UI architecture, form validation, and workflow routing.",
      "Managed complex application state with Redux Toolkit and integrated RESTful APIs using Axios.",
      "Implemented responsive Material UI and Tailwind CSS layouts alongside SSR strategies on Vercel.",
    ],
    techStack: [
      "Next.js",
      "MUI",
      "Redux Toolkit",
      "Tailwind CSS",
      "TypeScript",
      "Axios",
    ],
  },
  {
    id: 5,
    image: Work1,
    title: "Women Business Club",
    category: "next.js",
    link: "https://www.womensbusiness.club/",
    subtitle: "Event Management Platform",
    description:
      "Responsive community and event management platform supporting event creation, ticket booking, group management, and role-based access.",
    contribution:
      "Led front-end development across core event workflows, PayPal checkout integration, Zustand global state, and REST APIs.",
    achievements: [
      "Led front-end development of a responsive event platform with event creation, ticket booking, group management, and role-based access control.",
      "Integrated PayPal payment gateway for secure transactions and managed global state with Zustand.",
      "Connected frontend views with backend services through Axios-powered RESTful APIs.",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Zustand",
      "PayPal",
      "Axios",
    ],
  },
  {
    id: 6,
    image: AICoach,
    title: "AI Business Coach",
    category: "next.js",
    link: "#",
    subtitle: "AI-Powered Business Analysis Platform",
    description:
      "Responsive AI-assisted web application that guides founders through structured questionnaires and generates customized business strategy reports.",
    contribution:
      "Developed the multi-step wizard interface, validation flows, AI report views, and responsive styling with Material UI and Tailwind CSS.",
    achievements: [
      "Built a dynamic multi-step business questionnaire featuring custom validation and real-time user feedback.",
      "Integrated AI-powered analysis APIs to generate customized business plan drafts and strategic reports.",
      "Architected clean, reusable UI layouts using Next.js, TypeScript, Material UI, and Tailwind CSS.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Axios",
      "REST APIs",
    ],
  },
  {
    id: 7,
    image: Work4,
    title: "JLS Accounting",
    category: "react",
    link: "#",
    subtitle: "Tax Filing & Accounting Platform",
    description:
      "Tax filing and financial accounting web application built for limited companies, partnerships, and sole traders.",
    contribution:
      "Built interactive financial dashboard interfaces, responsive Bootstrap grids, and Axios REST API integrations for calculation workflows.",
    achievements: [
      "Designed an interactive financial dashboard for tax submissions, invoicing views, and corporate record logs.",
      "Integrated RESTful APIs via Axios to support secure financial calculation and reporting workflows.",
      "Built responsive layouts using Bootstrap, HTML5, and CSS3 for desktop and tablet environments.",
    ],
    techStack: [
      "React.js",
      "Bootstrap",
      "Axios",
      "REST APIs",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },
];

export const projectsNav: NavItem[] = [
  { name: "all", label: "All" },
  { name: "typo3", label: "TYPO3 CMS" },
  { name: "next.js", label: "Next.js" },
  { name: "react", label: "React.js" },
];
