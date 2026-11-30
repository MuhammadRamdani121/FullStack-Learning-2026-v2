import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav aria-label="Main navigation">
      {/* Desktop navigation */}
      <ul className="hidden items-center gap-8 md:flex">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-brand font-medium"
                    : "text-text-secondary hover:text-text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger button */}
      <button
        type="button"
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="border-border hover:bg-surface relative z-[60] flex h-10 w-10 items-center justify-center rounded-lg border transition md:hidden"
      >
        {isMenuOpen ? (
          /* Close icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          /* Hamburger icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile sidebar */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Blurred background overlay */}
          <div
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/30"
            style={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          />

          {/* Sidebar panel */}
          <aside
            id="mobile-navigation"
            className="border-border bg-background fixed top-0 left-0 z-50 flex h-dvh w-[85%] max-w-[320px] flex-col border-r p-5 shadow-2xl"
          >
            {/* Sidebar header */}
            <div className="mb-8 flex items-center justify-between">
              <span className="text-lg font-semibold">Navigation</span>

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="text-text-secondary hover:bg-surface hover:text-text-primary flex h-10 w-10 items-center justify-center rounded-lg transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation links */}
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center rounded-xl px-4 py-3 transition-colors ${
                        isActive
                          ? "bg-brand/10 text-brand font-medium"
                          : "text-text-secondary hover:bg-surface hover:text-text-primary"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Sidebar footer */}
            <div className="border-border mt-auto border-t pt-4">
              <p className="text-text-secondary text-sm">Muhammad Ramdani</p>
              <p className="text-text-secondary mt-1 text-xs">
                Junior Full Stack Developer
              </p>
            </div>
          </aside>
        </div>
      )}
    </nav>
  );
}
