import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import CertificateCard from "../components/certificates/CertificateCard";
import CertificateFilter from "../components/certificates/CertificateFilter";
import { certificates } from "../data/certificates";

export default function CertificatesPage() {
  const [search, setSearch] = useState("");
  const [selectedIssuer, setSelectedIssuer] = useState("Semua");

  const issuers = useMemo(
    () => [
      "Semua",
      ...new Set(certificates.map((certificate) => certificate.issuer)),
    ],
    [],
  );

  const filteredCertificates = useMemo(() => {
    return certificates.filter((certificate) => {
      const matchesIssuer =
        selectedIssuer === "Semua" || certificate.issuer === selectedIssuer;

      const searchValue = search.toLowerCase();

      const matchesSearch =
        certificate.title.toLowerCase().includes(searchValue) ||
        certificate.issuer.toLowerCase().includes(searchValue);

      return matchesIssuer && matchesSearch;
    });
  }, [search, selectedIssuer]);

  return (
    <main className="bg-background min-h-screen px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Back Navigation */}
        <Link
          to="/"
          className="text-text-muted hover:text-brand mb-10 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft size={18} />
          Kembali ke Home
        </Link>

        {/* Page Heading */}
        <header className="mb-12 text-center">
          <p className="text-brand mb-3 text-sm font-semibold tracking-widest uppercase">
            My Achievements
          </p>

          <h1 className="text-text text-3xl font-bold md:text-5xl">
            Semua Sertifikat
          </h1>

          <p className="text-text-muted mx-auto mt-4 max-w-2xl">
            Kumpulan sertifikat dari berbagai pelatihan, pembelajaran, dan
            pengembangan kemampuan.
          </p>
        </header>

        {/* Search and Filter */}
        <CertificateFilter
          search={search}
          onSearchChange={setSearch}
          issuers={issuers}
          selectedIssuer={selectedIssuer}
          onIssuerChange={setSelectedIssuer}
        />

        {/* Certificate Count */}
        <p className="text-text-muted mb-6 text-sm">
          Menampilkan{" "}
          <span className="text-text font-semibold">
            {filteredCertificates.length}
          </span>{" "}
          dari {certificates.length} sertifikat
        </p>

        {/* Certificate Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </div>
        ) : (
          <div className="border-border bg-surface rounded-2xl border px-6 py-16 text-center">
            <h2 className="text-text text-lg font-semibold">
              Sertifikat tidak ditemukan
            </h2>

            <p className="text-text-muted mt-2 text-sm">
              Coba gunakan kata kunci atau penerbit lainnya.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
