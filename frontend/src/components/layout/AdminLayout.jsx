import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { api } from "../../services/api";

const links = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/events", label: "Evenements" },
  { to: "/admin/services", label: "Services" },
  { to: "/admin/quotes", label: "Devis" },
];

export default function AdminLayout() {
  const [form, setForm] = useState({ email: "admin@example.com", password: "Admin@12345" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(api.getToken());

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api.login(form);
      api.setToken(data.token);
      setToken(data.token);
    } catch (err) {
      setError(err.message || "Connexion admin impossible.");
    } finally {
      setLoading(false);
    }
  };

  const onLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Ignore API logout failure and clear token locally.
    }
    api.clearToken();
    setToken(null);
  };

  if (!token) {
    return (
      <main className="container page-content">
        <section className="home-premium-services">
          <div className="home-premium-container">
            <div className="home-premium-section-header">
              <span className="home-premium-section-tag">Admin login</span>
              <h2 className="home-premium-section-title">Connexion administrateur</h2>
            </div>
            <form className="home-premium-form-card" onSubmit={onSubmit}>
              <input
                type="email"
                placeholder="Email admin"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
              <input
                type="password"
                placeholder="Mot de passe"
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
              <button className="home-premium-btn home-premium-btn-primary" type="submit">
                {loading ? "Connexion..." : "Se connecter"}
              </button>
              {error && <p className="error">{error}</p>}
            </form>
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar admin-topbar">
        <div className="container topbar-inner">
          <h1 className="brand">Admin EventApp</h1>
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
            <NavLink to="/" className="nav-link">
              Retour site
            </NavLink>
            <button type="button" className="nav-link nav-button" onClick={onLogout}>
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="container page-content">
        <Outlet />
      </main>
    </div>
  );
}
