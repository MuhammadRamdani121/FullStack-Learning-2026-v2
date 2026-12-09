import { useState } from "react";
import { Award, ExternalLink } from "lucide-react";
import type { Certificate } from "../../types/certificate";

interface CertificateCardProps {
  certificate: Certificate;
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="border-border bg-surface hover:border-brand/50 flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1">
      {/* Certificate Preview */}
      <figure className="bg-background relative aspect-[4/3] overflow-hidden">
        {certificate.image && !imageError ? (
          <img
            src={certificate.image}
            alt={certificate.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Award size={48} className="text-brand/60" />
          </div>
        )}
      </figure>

      {/* Certificate Information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <h3 className="text-text line-clamp-2 min-h-14 text-lg font-semibold">
            {certificate.title}
          </h3>

          <p className="text-text-muted mt-2 text-sm">{certificate.issuer}</p>

          <p className="text-text-muted mt-1 text-sm">{certificate.date}</p>
        </div>

        {/* Credential Link */}
        <div className="mt-5">
          {certificate.credentialUrl ? (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand hover:bg-brand-hover inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors"
            >
              Lihat Sertifikat
              <ExternalLink size={16} />
            </a>
          ) : (
            <span className="border-border text-text-muted inline-flex w-full cursor-not-allowed items-center justify-center rounded-lg border px-4 py-2.5 text-sm">
              Link belum tersedia
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
