export default function SkillsHeading() {
  return (
    <div className="mb-12 space-y-3">
      <p
        data-reveal
        className="text-brand font-medium tracking-widest uppercase"
      >
        Skills & Technologies
      </p>

      <h2
        data-reveal
        id="skills-heading"
        className="text-3xl font-bold sm:text-4xl"
      >
        Teknologi yang Saya Gunakan
      </h2>

      <p data-reveal className="text-text-secondary max-w-2xl leading-relaxed">
        Berbagai teknologi dan tools yang saya pelajari dan gunakan dalam proses
        pengembangan aplikasi serta project pribadi.
      </p>
    </div>
  );
}
