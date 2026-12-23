import type { Experience } from "../types/experience";

export const experienceData: Experience[] = [
  {
    id: 1,
    company: "Teras Lima",
    position: "Frontliner",
    period: "Agustus — Oktober 2026",
    description:
      "Bertanggung jawab dalam pelayanan pelanggan dan operasional area pelayanan.",
    responsibilities: [
      "Melayani pelanggan secara langsung serta membantu proses pemesanan makanan dan minuman.",
      "Memberikan informasi mengenai menu dan membantu memenuhi kebutuhan pelanggan.",
      "Menjaga kebersihan serta kerapian area pelayanan dan berkoordinasi dengan tim operasional.",
    ],
  },
  {
    id: 2,
    company: "PT Cralots",
    position: "Web Developer",
    period: "Januari — Desember 2024",
    description:
      "Mengembangkan aplikasi penjualan roti berbasis web menggunakan PHP dan MySQL.",
    responsibilities: [
      "Mengembangkan aplikasi penjualan roti berbasis web menggunakan PHP dan MySQL.",
      "Mendesain dan mengimplementasikan antarmuka responsif menggunakan Tailwind CSS.",
      "Mengembangkan fitur aplikasi pada sisi frontend dan backend sesuai kebutuhan.",
    ],
    technologies: ["PHP", "MySQL", "Tailwind CSS"],
  },
  {
    id: 3,
    company: "PT Qwash",
    position: "Desktop Application Developer",
    period: "Januari — Desember 2023",
    description:
      "Mengembangkan aplikasi penjualan rumah berbasis desktop menggunakan Java Swing dan MySQL.",
    responsibilities: [
      "Mengembangkan aplikasi penjualan rumah berbasis desktop menggunakan Java Swing dan MySQL.",
      "Mengimplementasikan fitur aplikasi untuk mendukung pengelolaan data penjualan.",
      "Mengemas aplikasi menjadi file executable (.exe) menggunakan Launch4j.",
    ],
    technologies: ["Java", "Java Swing", "MySQL", "Launch4j"],
  },
  {
    id: 4,
    company: "PT Inovation",
    position: "Staff Administrasi & Customer Service",
    period: "2020 — 2022",
    description:
      "Mendukung kegiatan administrasi kantor dan memberikan pelayanan kepada pelanggan.",
    responsibilities: [
      "Melakukan input, pengolahan, dan pembaruan data administrasi menggunakan Microsoft Excel.",
      "Membuat rekapitulasi data serta laporan operasional secara berkala.",
      "Menangani pertanyaan dan kebutuhan pelanggan serta memberikan informasi terkait layanan.",
      "Melakukan pemeriksaan dan pengarsipan dokumen untuk mendukung kegiatan operasional kantor.",
    ],
    technologies: ["Microsoft Excel", "Administrasi", "Customer Service"],
  },
  {
    id: 5,
    company: "PT Qwash",
    position: "Database Administrator",
    period: "Januari — Desember 2019",
    description:
      "Melakukan pengelolaan dan pemeliharaan database menggunakan MySQL.",
    responsibilities: [
      "Melakukan konfigurasi dan pengelolaan database MySQL.",
      "Membuat dan mengelola struktur database.",
      "Melakukan pengelolaan serta input data ke database.",
    ],
    technologies: ["MySQL", "Database Management"],
  },
];
