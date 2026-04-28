import { useEffect, useState } from "react";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function AdminEvents() {
  const initialForm = { title: "", description: "", date: "", location: "" };
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    setLoading(true);
    try {
      const data = await api.getEvents();
      setEvents(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Chargement des evenements impossible.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.adminUpdateEvent(editingId, form);
      } else {
        await api.adminCreateEvent(form);
      }
      setForm(initialForm);
      setEditingId(null);
      await loadEvents();
    } catch (err) {
      setError(err.message || "Enregistrement impossible.");
    }
  };

  const startEdit = (event) => {
    setEditingId(event.id);
    setForm({
      title: event.title || "",
      description: event.description || "",
      date: event.date ? String(event.date).replace(" ", "T").slice(0, 16) : "",
      location: event.location || "",
    });
  };

  const remove = async (id) => {
    try {
      await api.adminDeleteEvent(id);
      await loadEvents();
    } catch (err) {
      setError(err.message || "Suppression impossible.");
    }
  };

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Admin events</span>
            <h2 className="home-premium-section-title">Gestion des evenements</h2>
            <p className="home-premium-section-subtitle">Liste prete pour integration CRUD backend.</p>
          </div>
          <form className="home-premium-form-card" onSubmit={onSubmit}>
            <input
              placeholder="Titre"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              required
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              required
            />
            <input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
              required
            />
            <input
              placeholder="Lieu"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
              required
            />
            <div className="home-premium-hero-buttons">
              <button className="home-premium-btn home-premium-btn-primary" type="submit">
                {editingId ? "Mettre a jour" : "Ajouter evenement"}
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
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Date</th>
                  <th>Lieu</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>{event.title}</td>
                    <td>{event.date}</td>
                    <td>{event.location}</td>
                    <td>Planifie</td>
                    <td>
                      <button type="button" className="table-action" onClick={() => startEdit(event)}>
                        Editer
                      </button>
                      <button type="button" className="table-action danger" onClick={() => remove(event.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
