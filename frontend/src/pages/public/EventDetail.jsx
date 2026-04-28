import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getEvents()
      .then((data) => {
        const found = (Array.isArray(data) ? data : []).find((item) => item.id === Number(id));
        setEvent(found || null);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger cet evenement.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="home-premium-loader">Chargement de l'evenement...</div>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!event) {
    return <p className="home-premium-loader">Evenement introuvable.</p>;
  }

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-detail-card">
            <span className="home-premium-section-tag">Detail evenement</span>
            <h2 className="home-premium-section-title">{event.title}</h2>
            <p className="home-premium-section-subtitle">{event.location}</p>
            <p className="home-premium-section-subtitle">{event.date}</p>
            <p className="home-premium-section-subtitle">{event.description}</p>
            <ul className="home-premium-list">
              <li>Direction artistique complete</li>
              <li>Coordination technique et logistique</li>
              <li>Suivi invite et experience terrain</li>
            </ul>
            <Link to="/events" className="home-premium-btn home-premium-btn-secondary">
              Retour evenements
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
