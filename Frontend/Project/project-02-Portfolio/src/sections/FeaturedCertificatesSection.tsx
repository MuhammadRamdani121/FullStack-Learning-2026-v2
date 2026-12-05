import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CertificateCard from "../components/certificates/CertificateCard";
import { certificates } from "../data/certificates";

export default function FeaturedCertificatesSection() {
  const featuredCertificates = certificates
    .filter((certificate) => certificate.featured)
    .slice(0, 6);

  return (
    <section id="certificates" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-brand mb-2 text-sm font-semibold tracking-widest uppercase">
              Achievements
            </p>

            <h2 className="text-text text-3xl font-bold md:text-4xl">
              Sertifikat
            </h2>

            <p className="text-text-muted mt-3 max-w-xl">
              Beberapa sertifikat dan pencapaian dari proses belajar serta
              pengembangan kemampuan saya.
            </p>
          </div>

          <Link
            to="/certificates"
            className="text-brand hover:text-brand-hover inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            Lihat Semua Sertifikat
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Certificate Grid */}
        {featuredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCertificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        ) : (
          <p className="border-border bg-surface text-text-muted rounded-xl border p-8 text-center">
            Sertifikat akan segera ditambahkan.
          </p>
        )}
      </div>
    </section>
  );
}
