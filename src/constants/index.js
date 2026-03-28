import { n } from "maath/dist/index-43782085.esm";
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  python,
  numpy,
  pytorch,
  tensorflow,
  sql,
  powerbi,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  youth,
  iti,
  science,
  qworld,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI & ML Engineer",
    icon: web,
  },
  {
    title: "Data Scientist",
    icon: mobile,
  },
  {
    title: "Full Stack Developer",
    icon: backend,
  },
  {
    title: "Assistant Teacher",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "NumPy",
    icon: numpy,
  },
  {
    name: "Pytorch",
    icon: pytorch,
  },
  {
    name: "TensorFlow",
    icon: tensorflow,
  },
  {
    name: "SQL",
    icon: sql,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Power BI",
    icon: powerbi,
  },
];

const experiences = [
  {
    title: "Full Stack Developer Intern (.NET & Laravel)",
    company_name: "Ministry of Youth & Sports / Egypt",
    icon: youth,
    iconBg: "#383E56",
    date: "Mar 2022 - Jul 2023",
    points: [
      "Developed full-stack web applications using .NET and Laravel.",
      "Designed and implemented RESTful APIs and database systems.",
      "Built responsive user interfaces and optimized backend performance.",
    ],
  },
  {
    title: "AI & Machine Learning Trainee",
    company_name: "Information Technology Institute (ITI)",
    icon: iti,
    iconBg: "#E6DEDD",
    date: "Jul 2024 - Feb 2025",
    points: [
      "Trained in Machine Learning and Deep Learning fundamentals.",
      "Built predictive models using Python, NumPy, and TensorFlow.",
      "Applied data preprocessing, feature engineering, and model evaluation.",
      "Worked on real-world AI projects and data-driven solutions.",
    ],
  },
  {
    title: "Quantum Computing Trainee",
    company_name: "QWorld & QEgypt",
    icon: qworld,
    iconBg: "#383E56",
    date: "Jun 2025 - Oct 2025",
    points: [
      "Studied quantum computing principles and quantum algorithms.",
      "Implemented quantum circuits using Qiskit framework.",
      "Explored quantum problem-solving approaches beyond classical computing.",
      "Participated in international quantum computing workshops and labs."
    ],
  },
  {
    title: "Assistant Teacher",
    company_name: "Faculty of Science – Computer Science Department, Damietta University",
    icon: science,
    iconBg: "#E6DEDD",
    date: "Jun 2026 - Present",
    points: [
      "Assisting in teaching computer science and programming courses.",
      "Helping students understand data structures and algorithms.",
      "Guiding students in practical labs and coding problem-solving.",
      "Introducing fundamentals of AI, data science, and modern computing."
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
