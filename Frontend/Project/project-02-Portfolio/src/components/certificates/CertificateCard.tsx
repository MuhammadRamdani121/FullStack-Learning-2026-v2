import { ExternalLink, Download } from "lucide-react";
import type { Certificate } from "../../types/certificate";

interface CertificateCardProps {
  certificate: Certificate;
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <article className="border-border bg-surface hover:border-brand/50 flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1">
      {/* PDF Preview */}
      <figure className="bg-background relative aspect-[4/3] overflow-hidden">
        <iframe
          src={`${certificate.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
          title={certificate.title}
          className="pointer-events-none h-full w-full border-0"
          loading="lazy"
        />

        {/* Preview Overlay */}
        <a
          href={certificate.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat ${certificate.title}`}
          className="absolute inset-0 z-10 cursor-pointer"
        />
      </figure>

      {/* Certificate Information */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <h3 className="text-text-primary line-clamp-2 min-h-14 text-lg font-semibold">
            {certificate.title}
          </h3>

          <p className="text-text-secondary mt-2 text-sm">
            {certificate.issuer}
          </p>

          <p className="text-text-secondary mt-1 text-sm">{certificate.date}</p>
        </div>

        {/* PDF Actions */}
        <div className="mt-5 flex gap-2">
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand text-background hover:bg-brand-hover inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
          >
            Lihat Sertifikat
            <ExternalLink size={16} />
          </a>

          <a
            href={certificate.pdfUrl}
            download
            className="border-border text-text-primary hover:bg-surface-light inline-flex items-center justify-center rounded-lg border px-3 py-2.5 transition-colors"
            aria-label={`Download ${certificate.title}`}
            title="Download PDF"
          >
            <Download size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
