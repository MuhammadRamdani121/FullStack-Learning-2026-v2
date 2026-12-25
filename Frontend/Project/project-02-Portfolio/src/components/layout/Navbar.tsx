import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  FolderKanban,
  Award,
  Monitor,
} from "lucide-react";

const navItems = [
  {
    label: "Back to Home",
    path: "/",
    icon: Home,
    end: true,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: FolderKanban,
    end: false,
  },
  {
    label: "Certificates",
    path: "/certificates",
    icon: Award,
    end: false,
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav aria-label="Main navigation">
      {/* Hamburger Button */}
      <button
        type="button"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((prev) => !prev)}
        className="border-border bg-surface text-text-primary hover:bg-surface-light flex h-10 w-10 items-center justify-center rounded-lg border transition-colors"
      >
        {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      {/* Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="absolute inset-0 bg-black/30"
            style={{
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}
          />

          {/* Sidebar */}
          <aside className="border-border bg-background absolute top-0 left-0 z-10 flex h-dvh w-[85%] max-w-[320px] flex-col border-r p-5 shadow-2xl">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-text-primary text-lg font-semibold">
                  Navigation
                </h2>
                <p className="text-text-secondary mt-1 text-xs">
                  Explore my portfolio
                </p>
              </div>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="text-text-secondary hover:bg-surface-light flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
              >
                <X size={21} />
              </button>
            </div>

            {/* Navigation Links */}
            <div>
              <p className="text-text-secondary mb-3 px-3 text-xs font-semibold tracking-wider uppercase">
                Menu
              </p>

              <ul className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        end={item.end}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                            isActive
                              ? "bg-brand text-background font-medium"
                              : "text-text-secondary hover:bg-surface-light hover:text-text-primary"
                          }`
                        }
                      >
                        <Icon size={19} />
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Appearance */}
            <div className="border-border mt-8 border-t pt-6">
              <p className="text-text-secondary mb-3 px-3 text-xs font-semibold tracking-wider uppercase">
                Appearance
              </p>

              <div className="bg-surface border-border flex items-center justify-between rounded-xl border p-3">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon size={20} className="text-text-primary" />
                  ) : (
                    <Sun size={20} className="text-text-primary" />
                  )}

                  <div>
                    <p className="text-text-primary text-sm font-medium">
                      {theme === "dark" ? "Dark Mode" : "Light Mode"}
                    </p>
                    <p className="text-text-secondary text-xs">
                      Change appearance
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    theme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                  className="bg-brand text-background hover:bg-brand-hover flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
                >
                  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
            </div>

            {/* Profile Footer */}
            <div className="border-border mt-auto border-t pt-5">
              <div className="flex items-center gap-3">
                <div className="bg-surface-light text-text-primary flex h-10 w-10 items-center justify-center rounded-full">
                  <Monitor size={20} />
                </div>

                <div>
                  <p className="text-text-primary text-sm font-semibold">
                    Muhammad Ramdani
                  </p>
                  <p className="text-text-secondary text-xs">
                    Junior Full Stack Developer
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </nav>
  );
}
