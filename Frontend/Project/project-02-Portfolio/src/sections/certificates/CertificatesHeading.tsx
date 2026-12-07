import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CertificatesHeading() {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p
          data-reveal
          className="text-brand mb-2 text-sm font-semibold tracking-widest uppercase"
        >
          Achievements
        </p>

        <h2
          data-reveal
          id="certificates-heading"
          className="text-text text-3xl font-bold md:text-4xl"
        >
          Sertifikat
        </h2>

        <p data-reveal className="text-text-muted mt-3 max-w-xl">
          Beberapa sertifikat dan pencapaian dari proses belajar serta
          pengembangan kemampuan saya.
        </p>
      </div>

      <Link
        data-reveal
        to="/certificates"
        className="text-brand hover:text-brand-hover inline-flex items-center gap-2 text-sm font-medium transition-colors"
      >
        Lihat Semua Sertifikat
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
