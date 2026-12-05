import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ProjectsPage from "../pages/ProjectPage";
import ProjectDetailPage from "../pages/ProjectDetailPage";
import CertificatesPage from "../pages/CertificatesPage";

export default function AppRouter() {
  return (
    <Routes>
      {/* Homepage */}
      <Route path="/" element={<HomePage />} />

      {/* Semua Projects */}
      <Route path="/projects" element={<ProjectsPage />} />

      {/* Detail Project */}
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />

      <Route path="/certificates" element={<CertificatesPage />} />
    </Routes>
  );
}
