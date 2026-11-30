import HeroSection from "../sections/HeroSection";
import AboutSection from "../sections/AboutSection";
import EducationSection from "../sections/EducationSection";
import SkillsSection from "../sections/SkillsSection";

export default function HomePage() {
  return (
    <main>
      {/* Perkenalan utama */}
      <HeroSection />

      {/* Informasi mengenai diri dan background */}
      <AboutSection />

      <EducationSection />

      <SkillsSection />
    </main>
  );
}
