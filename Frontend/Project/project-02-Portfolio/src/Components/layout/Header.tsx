import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="border-border bg-background sticky top-0 z-50 border-b">
      {/* Wrapper untuk mengatur lebar dan posisi konten header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo sekaligus link kembali ke Home */}
        <Link
          to="/"
          className="text-text-primary font-bold"
          aria-label="Ramdani - Home"
        >
          Ramdani<span className="text-brand">.</span>
        </Link>

        {/* Navigasi utama website */}
        <Navbar />
      </div>
    </header>
  );
}
