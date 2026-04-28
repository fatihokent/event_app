import "../../styles/home-premium.css";
import { useEffect, useState } from "react";
import { api } from "../../services/api";

const statuses = [
  { value: "pending", label: "En attente" },
  { value: "reviewed", label: "En revue" },
  { value: "approved", label: "Valide" },
  { value: "rejected", label: "Refuse" },
];

export default function AdminQuotes() {
  const [quotes, setQuotes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadQuotes = async () => {
    setLoading(true);
    try {
      const data = await api.adminGetQuotes();
      setQuotes(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Chargement des devis impossible.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuotes();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.adminUpdateQuoteStatus(id, status);
      await loadQuotes();
    } catch (err) {
      setError(err.message || "Mise a jour du statut impossible.");
    }
  };

  const remove = async (id) => {
    try {
      await api.adminDeleteQuote(id);
      await loadQuotes();
    } catch (err) {
      setError(err.message || "Suppression impossible.");
    }
  };

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Admin devis</span>
            <h2 className="home-premium-section-title">Gestion des devis</h2>
            <p className="home-premium-section-subtitle">
              Tableau de suivi pour qualification commerciale et changements de statut.
            </p>
          </div>
          {error && <p className="error">{error}</p>}
          {loading && <p className="home-premium-loader">Chargement...</p>}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Client</th>
                  <th>Email</th>
                  <th>Service</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((quote) => (
                  <tr key={quote.id}>
                    <td>{quote.id}</td>
                    <td>{quote.name}</td>
                    <td>{quote.email}</td>
                    <td>{quote.service?.name || "-"}</td>
                    <td>{quote.status}</td>
                    <td>
                      {statuses.map((status) => (
                        <button
                          key={status.value}
                          type="button"
                          className="table-action"
                          onClick={() => updateStatus(quote.id, status.value)}
                        >
                          {status.label}
                        </button>
                      ))}
                      <button type="button" className="table-action danger" onClick={() => remove(quote.id)}>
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
