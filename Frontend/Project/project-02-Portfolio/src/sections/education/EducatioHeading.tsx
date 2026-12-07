export default function EducationHeading() {
  return (
    <div className="mb-12 space-y-3">
      <p
        data-reveal
        className="text-brand font-medium tracking-widest uppercase"
      >
        Education
      </p>

      <h2
        data-reveal
        id="education-heading"
        className="text-3xl font-bold sm:text-4xl"
      >
        Riwayat Pendidikan
      </h2>

      <p data-reveal className="text-text-secondary max-w-2xl">
        Perjalanan pendidikan yang menjadi bagian dari proses pengembangan diri
        dan pengetahuan saya.
      </p>
    </div>
  );
}
