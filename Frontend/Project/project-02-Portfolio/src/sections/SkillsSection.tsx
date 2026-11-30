import SkillCard from "../components/skills/SkillCard";
import { skillCategories } from "../data/skills";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12 space-y-3">
          <p className="text-brand font-medium tracking-widest uppercase">
            Skills & Technologies
          </p>

          <h2 id="skills-heading" className="text-3xl font-bold sm:text-4xl">
            Teknologi yang Saya Gunakan
          </h2>

          <p className="text-text-secondary max-w-2xl leading-relaxed">
            Berbagai teknologi dan tools yang saya pelajari dan gunakan dalam
            proses pengembangan aplikasi serta project pribadi.
          </p>
        </div>

        {/* Skills grid */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <li key={category.id}>
              <SkillCard category={category} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
