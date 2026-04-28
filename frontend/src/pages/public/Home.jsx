import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

const stats = [
  { value: "500+", label: "Clients satisfaits" },
  { value: "120+", label: "Projets realises" },
  { value: "15+", label: "Experts dedies" },
  { value: "98%", label: "Taux de recommandation" },
];

export default function Home() {
  const [services, setServices] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.getServices(), api.getEvents()])
      .then(([servicesData, eventsData]) => {
        setServices((Array.isArray(servicesData) ? servicesData : []).slice(0, 3));
        setEvents((Array.isArray(eventsData) ? eventsData : []).slice(0, 3));
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger les donnees d'accueil.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-premium">
      <section className="home-premium-hero">
        <div className="home-premium-container">
          <div className="home-premium-hero-content">
            <div className="home-premium-hero-badge">Excellence depuis 2020</div>
            <h1 className="home-premium-hero-title">
              Transformez vos idees en
              <span className="home-premium-hero-gradient"> realite premium</span>
            </h1>
            <p className="home-premium-hero-subtitle">
              Decouvrez une experience unique ou l'innovation rencontre l'elegance. Nos solutions
              sur-mesure propulsent votre entreprise vers de nouveaux sommets.
            </p>
            <div className="home-premium-hero-buttons">
              <Link to="/quote" className="home-premium-btn home-premium-btn-primary">
                Commencer l'aventure
              </Link>
              <Link to="/services" className="home-premium-btn home-premium-btn-secondary">
                Decouvrir nos services
              </Link>
            </div>
          </div>
        </div>
        <div className="home-premium-hero-background">
          <div className="home-premium-hero-gradient-1" />
          <div className="home-premium-hero-gradient-2" />
        </div>
      </section>

      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Nos prestations</span>
            <h2 className="home-premium-section-title">Des services d'exception pour votre succes</h2>
            <p className="home-premium-section-subtitle">
              Une approche personnalisee alliee a un savoir-faire reconnu
            </p>
          </div>
          {loading ? (
            <div className="home-premium-loader">Chargement des services...</div>
          ) : (
            <div className="home-premium-services-grid">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="home-premium-service-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="home-premium-service-icon">✨</div>
                  <h3 className="home-premium-service-title">{service.name}</h3>
                  <p className="home-premium-service-description">{service.description}</p>
                  <Link to={`/services/${service.id}`} className="home-premium-service-link">
                    En savoir plus →
                  </Link>
                </div>
              ))}
            </div>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      </section>

      <section className="home-premium-stats">
        <div className="home-premium-container">
          <div className="home-premium-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="home-premium-stat-item">
                <div className="home-premium-stat-value">{stat.value}</div>
                <div className="home-premium-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">A venir</span>
            <h2 className="home-premium-section-title">Evenements & rencontres exclusives</h2>
          </div>
          {loading ? (
            <div className="home-premium-loader">Chargement des evenements...</div>
          ) : (
            <div className="home-premium-events-grid">
              {events.map((event, index) => (
                <div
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
                    <p className="home-premium-event-description">{event.description}</p>
                    <Link to={`/events/${event.id}`} className="home-premium-event-link">
                      Voir le detail →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="home-premium-cta">
        <div className="home-premium-container">
          <div className="home-premium-cta-card">
            <h2 className="home-premium-cta-title">Pret a donner vie a vos ambitions ?</h2>
            <p className="home-premium-cta-subtitle">
              Rejoignez les entreprises qui nous font confiance et beneficiez d'une expertise
              premium.
            </p>
            <div className="home-premium-cta-buttons">
              <Link to="/quote" className="home-premium-btn home-premium-btn-primary home-premium-btn-large">
                Discutons de votre projet
              </Link>
              <Link to="/about" className="home-premium-btn home-premium-btn-outline">
                En savoir plus sur nous
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
