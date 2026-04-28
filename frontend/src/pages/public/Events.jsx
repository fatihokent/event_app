import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getEvents()
      .then((data) => {
        setEvents(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger les evenements.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Evenements</span>
            <h2 className="home-premium-section-title">Nos references recentes et productions a venir</h2>
          </div>
          {loading && <div className="home-premium-loader">Chargement des evenements...</div>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && events.length === 0 && <p className="home-premium-loader">Aucun evenement disponible.</p>}
          <div className="home-premium-events-grid">
            {events.map((event, index) => (
              <article
                key={event.id}
                className="home-premium-event-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="home-premium-event-content">
                  <div className="home-premium-event-date">
                    <span className="home-premium-event-day">{new Date(event.date).getDate()}</span>
                    <span className="home-premium-event-month">
                      {new Date(event.date).toLocaleString("fr", { month: "short" })}
                    </span>
                  </div>
                  <h3 className="home-premium-event-title">{event.title}</h3>
                  <p className="home-premium-event-description">{event.location}</p>
                  <p className="home-premium-event-description">{event.description}</p>
                  <Link to={`/events/${event.id}`} className="home-premium-event-link">
                    Voir le detail →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
