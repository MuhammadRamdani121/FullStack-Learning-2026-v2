import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ProjectsPage from "../pages/ProjectPage";

export default function AppRouter() {
  return (
    // Menentukan halaman yang ditampilkan berdasarkan URL
    <Routes>
      {/* Route untuk Homepage */}
      <Route path="/" element={<HomePage />} />

      {/* Route untuk halaman Projects & Certificates */}
      <Route path="/projects" element={<ProjectsPage />} />
    </Routes>
  );
}
