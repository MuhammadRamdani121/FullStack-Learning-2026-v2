import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: 1,
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    description:
      "A personal portfolio website showcasing my profile, educational background, technical skills, projects, certificates, and contact information.",
    category: "Frontend Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    image: "/images/projects/portfolio.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 2,
    slug: "developer-documentation",
    title: "Developer Documentation Website",
    description:
      "A personal learning documentation website containing notes, tutorials, code examples, and references for various web development technologies.",
    category: "Frontend Development",
    technologies: ["React", "JavaScript", "Tailwind CSS", "React Router"],
    image: "/images/projects/devdocs.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 3,
    slug: "accurate-5-practice",
    title: "Accurate 5 Desktop Practice",
    description:
      "A practice project involving company setup, opening balances, customer and supplier management, purchase and sales transactions, inventory management, and financial reporting using Accurate 5 Desktop.",
    category: "Accounting Software",
    technologies: ["Accurate 5", "Data Management", "Inventory", "Reporting"],
    image: "/images/projects/accurate.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 4,
    slug: "task-management",
    title: "Task Management Application",
    description:
      "A task management application that allows users to organize daily activities, create tasks, update task statuses, set priorities, and track their productivity through a simple and intuitive interface.",
    category: "Full Stack Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/images/projects/task-management.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 5,
    slug: "inventory-management",
    title: "Inventory Management System",
    description:
      "A web-based inventory management system designed to manage product data, monitor stock levels, record incoming and outgoing goods, and generate inventory reports.",
    category: "Full Stack Development",
    technologies: ["PHP", "Laravel", "MySQL", "Bootstrap"],
    image: "/images/projects/inventory.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 6,
    slug: "sales-customer-management",
    title: "Sales & Customer Management System",
    description:
      "A web application for managing customer information, recording sales transactions, organizing product data, and monitoring sales performance through a dashboard.",
    category: "Full Stack Development",
    technologies: ["React", "Node.js", "Express.js", "MySQL"],
    image: "/images/projects/sales-management.png",
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
];
