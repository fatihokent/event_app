import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function ServiceDetail() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getServices()
      .then((data) => {
        const found = (Array.isArray(data) ? data : []).find((item) => item.id === Number(id));
        setService(found || null);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger ce service.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="home-premium-loader">Chargement du service...</div>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!service) {
    return <p className="home-premium-loader">Service introuvable.</p>;
  }

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-detail-card">
            <span className="home-premium-section-tag">Detail service</span>
            <h2 className="home-premium-section-title">{service.name}</h2>
            <img
              className="home-premium-detail-image"
              src={service.image || "https://via.placeholder.com/1200x700?text=Service"}
              alt={service.name}
            />
            <p className="home-premium-section-subtitle">{service.description}</p>
            <ul className="home-premium-list">
              <li>Chef de projet dedie</li>
              <li>Retroplanning detaille</li>
              <li>Reporting hebdomadaire</li>
            </ul>
            <div className="home-premium-hero-buttons">
              <Link to="/quote" className="home-premium-btn home-premium-btn-primary">
                Demander ce service
              </Link>
              <Link to="/services" className="home-premium-btn home-premium-btn-secondary">
                Retour services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
