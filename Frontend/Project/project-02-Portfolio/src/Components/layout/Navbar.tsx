import { NavLink } from "react-router-dom";

// Data navigasi website
const navItems = [
  { label: "Home", path: "/" },
  { label: "Projects", path: "/projects" },
];

export default function Navbar() {
  return (
    <nav aria-label="Main navigation">
      {/* Menampilkan daftar link navigasi */}
      <ul className="flex items-center gap-6">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `transition-colors duration-200 ${
                  isActive
                    ? "text-brand"
                    : "text-text-secondary hover:text-text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
