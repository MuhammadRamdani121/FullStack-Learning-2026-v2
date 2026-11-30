export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-border border-t py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        {/* About description */}
        <div className="space-y-6">
          <p className="text-brand font-medium tracking-widest uppercase">
            About Me
          </p>

          <h2 id="about-heading" className="text-3xl font-bold sm:text-4xl">
            Tentang Saya
          </h2>

          <p className="text-text-secondary leading-relaxed">
            Saya merupakan lulusan Teknik Informatika dari Universitas Pamulang.
            Saya memiliki ketertarikan di bidang pengembangan aplikasi web,
            khususnya Frontend dan Backend Development.
          </p>

          <p className="text-text-secondary leading-relaxed">
            Saya senang mempelajari teknologi baru dan mengimplementasikannya ke
            dalam project, mulai dari membangun tampilan website hingga
            mengembangkan fungsionalitas aplikasi.
          </p>

          <p className="text-text-secondary leading-relaxed">
            Saat ini saya terus mengembangkan kemampuan melalui project pribadi
            dan pembelajaran mandiri. Saya terbuka terhadap kesempatan untuk
            berkembang dan berkontribusi dalam lingkungan kerja profesional.
          </p>
        </div>

        {/* Profile overview */}
        <article className="border-border bg-surface rounded-2xl border p-6 shadow-lg sm:p-8">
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
                {[
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "Laravel",
                  "Node.js",
                  "MySQL",
                ].map((technology) => (
                  <span
                    key={technology}
                    className="border-border bg-background rounded-lg border px-3 py-1.5 text-sm"
                  >
                    {technology}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
