export default function Footer() {
  return (
    <footer className="border-border border-t">
      {/* Wrapper untuk menjaga alignment footer dengan konten utama */}
      <div className="mx-auto max-w-7xl px-6 py-6">
        {/* Copyright dengan tahun otomatis */}
        <p className="text-text-secondary text-sm">
          © {new Date().getFullYear()} Muhammad Ramdani. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
