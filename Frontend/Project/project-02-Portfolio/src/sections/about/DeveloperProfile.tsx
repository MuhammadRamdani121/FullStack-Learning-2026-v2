const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Laravel",
  "Node.js",
  "MySQL",
];

export default function DeveloperProfile() {
  return (
    <article
      data-reveal
      className="border-border bg-surface rounded-2xl border p-6 shadow-lg sm:p-8"
    >
      <h3 className="mb-6 text-xl font-semibold">Developer Profile</h3>

      <dl className="space-y-5">
        <div>
          <dt className="text-text-secondary mb-1 text-sm">Education</dt>
          <dd className="font-medium">Teknik Informatika</dd>
          <dd className="text-text-secondary text-sm">
            Universitas Pamulang · 2020–2024
          </dd>
        </div>

        <div className="border-border border-t pt-5">
          <dt className="text-text-secondary mb-1 text-sm">
            Development Focus
          </dt>
          <dd className="font-medium">Frontend & Full Stack Development</dd>
        </div>

        <div className="border-border border-t pt-5">
          <dt className="text-text-secondary mb-1 text-sm">Location</dt>
          <dd className="font-medium">Indonesia 🇮🇩</dd>
        </div>

        <div className="border-border border-t pt-5">
          <dt className="text-text-secondary mb-3 text-sm">Technologies</dt>

          <dd className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                data-reveal
                className="border-border bg-background rounded-lg border px-3 py-1.5 text-sm"
              >
                {technology}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </article>
  );
}
