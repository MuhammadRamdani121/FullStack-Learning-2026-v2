import type { SkillCategory } from "../types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Membangun antarmuka website yang responsif dan interaktif.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Tailwind CSS",
    ],
  },
  {
    id: 2,
    title: "Backend Development",
    description: "Mengembangkan logika aplikasi dan pemrosesan sisi server.",
    skills: ["PHP", "Laravel", "Node.js", "Express.js"],
  },
  {
    id: 3,
    title: "Desktop Application",
    description:
      "Mengembangkan aplikasi desktop dan mengelola implementasinya.",
    skills: ["Java", "Java Swing", "NetBeans", "Launch4j"],
  },
  {
    id: 4,
    title: "Database Management",
    description: "Mengelola struktur, penyimpanan, dan pengolahan data.",
    skills: ["MySQL", "Microsoft SQL Server"],
  },
  {
    id: 5,
    title: "Tools & Software",
    description: "Tools untuk pengembangan aplikasi dan pengelolaan proyek.",
    skills: ["Git", "GitHub", "Vite", "VS Code"],
  },
  {
    id: 6,
    title: "Office & Administration",
    description: "Mendukung kegiatan administrasi dan pelayanan pelanggan.",
    skills: [
      "Microsoft Excel",
      "Data Entry",
      "Data Processing",
      "Document Management",
      "Customer Service",
    ],
  },
];
