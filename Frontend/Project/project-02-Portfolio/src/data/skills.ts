import type { SkillCategory } from "../types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Membangun interface website yang responsif dan interaktif.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
    ],
  },
  {
    id: 2,
    title: "Backend Development",
    description: "Mengembangkan logic aplikasi dan server-side.",
    skills: ["PHP", "Laravel", "Node.js", "Express.js"],
  },
  {
    id: 3,
    title: "Database",
    description: "Mengelola dan mengolah data aplikasi.",
    skills: ["MySQL", "Microsoft SQL Server"],
  },
  {
    id: 4,
    title: "Tools & Software",
    description: "Tools yang digunakan dalam development dan produktivitas.",
    skills: ["Git", "GitHub", "Vite", "VS Code", "NetBeans", "Microsoft Excel"],
  },
];
