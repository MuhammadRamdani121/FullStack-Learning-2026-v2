import { Link } from "react-router-dom";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="border-border bg-background sticky top-0 z-50 border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Navbar />

        <Link
          to="/"
          className="text-text-primary text-xl font-bold"
          aria-label="Ramdani - Home"
        >
          Muhammad Ramdani<span className="text-brand"></span>
        </Link>
      </div>
    </header>
  );
}
