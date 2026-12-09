import type { Experience } from "../types/experience";

export const experienceData: Experience[] = [
  {
    id: 1,
    company: "Teras Lima",
    position: "Frontliner",
    period: "Agustus 2026 — Oktober 2026",
    description: "Menjalani masa pelatihan untuk posisi Frontliner.",
    responsibilities: [],
  },
  {
    id: 2,
    company: "PT Cralots",
    position: "Web Developer Intern",
    period: "Januari 2024 — Juni 2024",
    description:
      "Mengembangkan aplikasi web penjualan roti menggunakan PHP dan MySQL.",
    responsibilities: [
      "Mengembangkan fitur frontend dan backend aplikasi.",
      "Membangun antarmuka responsif menggunakan Tailwind CSS.",
      "Mengelola data aplikasi menggunakan MySQL.",
    ],
    technologies: ["PHP", "MySQL", "Tailwind CSS"],
  },
  {
    id: 3,
    company: "PT Qwash",
    position: "Desktop App Developer Intern",
    period: "Januari 2023 — Juni 2023",
    description:
      "Mengembangkan aplikasi desktop penjualan rumah menggunakan Java Swing dan MySQL.",
    responsibilities: [
      "Membangun aplikasi desktop menggunakan Java Swing.",
      "Mengelola penyimpanan data menggunakan MySQL.",
      "Mengemas aplikasi menjadi file executable (.exe) menggunakan Launch4j.",
    ],
    technologies: ["Java", "Java Swing", "MySQL", "Launch4j"],
  },
];
