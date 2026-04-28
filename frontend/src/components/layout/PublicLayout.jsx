import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "A propos" },
  { to: "/services", label: "Services" },
  { to: "/events", label: "Evenements" },
  { to: "/gallery", label: "Galerie" },
  { to: "/quote", label: "Devis" },
];

export default function PublicLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <h1 className="brand">EventApp Agency</h1>
          <nav className="nav">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="container page-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>EventApp Agency - Organisation evenementielle premium.</p>
          <NavLink to="/admin/dashboard" className="admin-link">
            Espace admin
          </NavLink>
        </div>
      </footer>
    </div>
  );
}
