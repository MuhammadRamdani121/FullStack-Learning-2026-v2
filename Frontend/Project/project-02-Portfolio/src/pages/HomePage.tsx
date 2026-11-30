import HeroSection from "../sections/HeroSection";
import AboutSection from "../sections/AboutSection";
import EducationSection from "../sections/EducationSection";
import SkillsSection from "../sections/SkillsSection";
import FeaturedProjectsSection from "../sections/FeaturedProjectsSection";

export default function HomePage() {
  return (
    <main>
      {/* Perkenalan utama */}
      <HeroSection />

      {/* Informasi mengenai diri dan background */}
      <AboutSection />

      <EducationSection />

      <SkillsSection />

      <FeaturedProjectsSection />
    </main>
  );
}
