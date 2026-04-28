import { useEffect, useState } from "react";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function AdminServices() {
  const initialForm = { name: "", description: "", price: "", image: "" };
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadServices = async () => {
    setLoading(true);
    try {
      const data = await api.getServices();
      setServices(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Chargement des services impossible.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: form.price ? Number(form.price) : null };
      if (editingId) {
        await api.adminUpdateService(editingId, payload);
      } else {
        await api.adminCreateService(payload);
      }
      setForm(initialForm);
      setEditingId(null);
      await loadServices();
    } catch (err) {
      setError(err.message || "Enregistrement impossible.");
    }
  };

  const startEdit = (service) => {
    setEditingId(service.id);
    setForm({
      name: service.name || "",
      description: service.description || "",
      price: service.price ?? "",
      image: service.image || "",
    });
  };

  const remove = async (id) => {
    try {
      await api.adminDeleteService(id);
      await loadServices();
    } catch (err) {
      setError(err.message || "Suppression impossible.");
    }
  };

  return (
    <div className="home-premium">
      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Admin services</span>
            <h2 className="home-premium-section-title">Gestion des services</h2>
            <p className="home-premium-section-subtitle">
              Catalogue interne pour edition et publication des offres.
            </p>
          </div>
          <form className="home-premium-form-card" onSubmit={onSubmit}>
            <input
              placeholder="Nom du service"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              required
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              required
            />
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Prix"
              value={form.price}
              onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
            />
            <input
              placeholder="URL image"
              value={form.image}
              onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
            />
            <div className="home-premium-hero-buttons">
              <button className="home-premium-btn home-premium-btn-primary" type="submit">
                {editingId ? "Mettre a jour" : "Ajouter service"}
              </button>
              {editingId && (
                <button
                  className="home-premium-btn home-premium-btn-secondary"
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm(initialForm);
                  }}
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
          {error && <p className="error">{error}</p>}
          {loading && <p className="home-premium-loader">Chargement...</p>}
          <div className="home-premium-services-grid">
            {services.map((service) => (
              <article key={service.id} className="home-premium-service-card">
                <h3 className="home-premium-service-title">{service.name}</h3>
                <p className="home-premium-service-description">{service.description}</p>
                <p className="home-premium-price">{service.price.toLocaleString("fr-FR")} MAD</p>
                <div className="home-premium-hero-buttons">
                  <button
                    type="button"
                    className="home-premium-btn home-premium-btn-secondary"
                    onClick={() => startEdit(service)}
                  >
                    Editer
                  </button>
                  <button
                    type="button"
                    className="home-premium-btn home-premium-btn-outline"
                    onClick={() => remove(service.id)}
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
