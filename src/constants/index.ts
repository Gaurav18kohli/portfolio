import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  carrent,
  jobit,
  tripguide,
  java,
  python,
  express,
  mysql,
  bootstrap,
  github,
} from "../assets";

export const navLinks: TNavLink[] = [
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

const services: TService[] = [
  {
    title: "Full Stack Developer",
    icon: web,
  },
  {
    title: "Java Developer",
    icon: backend,
  },
  {
    title: "Python Developer",
    icon: mobile,
  },
  {
    title: "DSA Problem Solver",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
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
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Bootstrap",
    icon: bootstrap,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express JS",
    icon: express,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "GitHub",
    icon: github,
  },
];

const experiences: TExperience[] = [
  {
    title: "Private Tutor",
    companyName: "Self Employed",
    icon: creator,
    iconBg: "#383E56",
    date: "2021 - 2024",
    points: [
      "Taught students up to Class 10 and helped improve their academic performance.",
      "Built strong communication, patience, and explanation skills through one-to-one teaching.",
      "Strengthened problem-solving ability by helping students understand concepts step by step.",
    ],
  },
  {
    title: "Bachelor of Computer Applications",
    companyName: "Guru Kashi University",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Jul 2024 - Jun 2027",
    points: [
      "Completed BCA 1year with a CGPA of 9.14.",
      "Built a strong foundation in programming, web development, databases, and software development.",
      "Worked on projects using JavaScript, Node.js, Express.js, MongoDB, Python, and frontend technologies.",
    ],
  },
  {
    title: "Higher Secondary",
    companyName: "Mukherjee Seminary",
    icon: mobile,
    iconBg: "#383E56",
    date: "Apr 2022 - Feb 2024",
    points: [
      "Completed higher secondary education with 85.8 percent.",
      "Developed discipline, consistency, and a strong academic base for technical studies.",
    ],
  },
];

const testimonials: TTestimonial[] = [];

const projects: TProject[] = [
  {
    name: "Wanderlust",
    description:
      "A full-stack travel web application built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB. It includes user authentication, secure sessions, location-based features, ratings, caching, and a responsive interface.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "expressjs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/Gaurav18kohli/wanderlust",
    liveLink: "https://wanderlust-gk.onrender.com"
  },
  {
    name: "Banking Management System",
    description:
      "A banking system developed with Python and Streamlit that supports account creation, deposit, withdrawal, and balance checking with a clean and interactive user interface.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "streamlit",
        color: "green-text-gradient",
      },
      {
        name: "banking",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/Gaurav18kohli",
  },
  {
    name: "Weather App",
    description:
      "A JavaScript-based weather application that integrates external APIs to fetch and display real-time weather information based on the user's input.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "api",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/Gaurav18kohli",
  },
];

export { services, technologies, experiences, testimonials, projects };
