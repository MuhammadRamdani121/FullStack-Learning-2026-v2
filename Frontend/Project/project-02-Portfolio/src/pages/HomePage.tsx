import HeroSection from "../sections/hero/HeroSection";
import AboutSection from "../sections/about/AboutSection";
import EducationSection from "../sections/education/EducationSection";
import SkillsSection from "../sections/skills/SkillsSection";
import ProjectsSection from "../sections/projects/ProjectsSection";
import CertificatesSection from "../sections/certificates/CertificatesSection";
import ContactSection from "../sections/contact/ContactSection";

export default function HomePage() {
  return (
    <main>
      {/* Perkenalan utama */}
      <HeroSection />

      {/* Informasi mengenai diri dan background */}
      <AboutSection />

      <EducationSection />

      <SkillsSection />

      <ProjectsSection />

      <CertificatesSection />

      <ContactSection />
    </main>
  );
}
