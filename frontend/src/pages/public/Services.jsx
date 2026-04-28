import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getServices()
      .then((data) => {
        setServices(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger les services.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-premium">
      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Nos services</span>
            <h2 className="home-premium-section-title">Des offres modulables selon votre contexte</h2>
          </div>
          {loading && <div className="home-premium-loader">Chargement des services...</div>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && services.length === 0 && (
            <p className="home-premium-loader">Aucun service disponible pour le moment.</p>
          )}
          <div className="home-premium-services-grid">
            {services.map((service, index) => (
              <article
                key={service.id}
                className="home-premium-service-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  className="home-premium-thumb"
                  src={service.image || "https://via.placeholder.com/800x500?text=Service"}
                  alt={service.name}
                />
                <h3 className="home-premium-service-title">{service.name}</h3>
                <p className="home-premium-service-description">{service.description}</p>
                <p className="home-premium-price">{Number(service.price || 0).toLocaleString("fr-FR")} MAD</p>
                <Link to={`/services/${service.id}`} className="home-premium-service-link">
                  Voir le detail →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
