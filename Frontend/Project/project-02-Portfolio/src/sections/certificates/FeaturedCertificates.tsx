import CertificateCard from "../../components/certificates/CertificateCard";
import { certificates } from "../../data/certificates";

export default function FeaturedCertificates() {
  const featuredCertificates = certificates
    .filter((certificate) => certificate.featured)
    .slice(0, 6);

  if (featuredCertificates.length === 0) {
    return (
      <p className="border-border bg-surface text-text-muted rounded-xl border p-8 text-center">
        Sertifikat akan segera ditambahkan.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featuredCertificates.map((certificate) => (
        <li key={certificate.id} data-reveal>
          <CertificateCard certificate={certificate} />
        </li>
      ))}
    </ul>
  );
}
