import { Search } from "lucide-react";

interface CertificateFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  issuers: string[];
  selectedIssuer: string;
  onIssuerChange: (issuer: string) => void;
}

export default function CertificateFilter({
  search,
  onSearchChange,
  issuers,
  selectedIssuer,
  onIssuerChange,
}: CertificateFilterProps) {
  return (
    <div className="mb-10 flex flex-col gap-5">
      {/* Search */}
      <div className="relative mx-auto w-full max-w-xl">
        <Search
          size={20}
          className="text-text-secondary absolute top-1/2 left-4 -translate-y-1/2"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari sertifikat..."
          className="border-border bg-surface text-text-primary placeholder:text-text-secondary focus:border-brand w-full rounded-xl border py-3 pr-4 pl-12 transition-colors outline-none"
        />
      </div>

      {/* Issuer Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {issuers.map((issuer) => (
          <button
            key={issuer}
            type="button"
            onClick={() => onIssuerChange(issuer)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              selectedIssuer === issuer
                ? "border-brand bg-brand text-background"
                : "border-border bg-surface text-text-secondary hover:border-brand hover:text-brand"
            }`}
          >
            {issuer}
          </button>
        ))}
      </div>
    </div>
  );
}
