import HeroSection from "../sections/hero/HeroSection";
import AboutSection from "../sections/about/AboutSection";
import EducationSection from "../sections/education/EducationSection";
import ExperienceSection from "../sections/experience/ExperienceSection";
import SkillsSection from "../sections/skills/SkillsSection";
import ProjectsSection from "../sections/projects/ProjectsSection";
import CertificatesSection from "../sections/certificates/CertificatesSection";
import ContactSection from "../sections/contact/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <AboutSection />

      <EducationSection />

      <ExperienceSection />

      <SkillsSection />

      <ProjectsSection />

      <CertificatesSection />

      <ContactSection />
    </main>
  );
}
