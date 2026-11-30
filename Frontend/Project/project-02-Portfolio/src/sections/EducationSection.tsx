import EducationCard from "../components/education/EducationCard";
import { educationData } from "../data/education";

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12 space-y-3">
          <p className="text-brand font-medium tracking-widest uppercase">
            Education
          </p>

          <h2 id="education-heading" className="text-3xl font-bold sm:text-4xl">
            Riwayat Pendidikan
          </h2>

          <p className="text-text-secondary max-w-2xl">
            Perjalanan pendidikan yang menjadi bagian dari proses pengembangan
            diri dan pengetahuan saya.
          </p>
        </div>

        {/* Education timeline */}
        <ol className="border-border relative space-y-8 border-l pl-6 sm:pl-8">
          {educationData.map((education) => (
            <EducationCard key={education.id} education={education} />
          ))}
        </ol>
      </div>
    </section>
  );
}
