import { dashboardStats } from "../../data/siteData";
import "../../styles/home-premium.css";

export default function Dashboard() {
  return (
    <div className="home-premium">
      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Admin</span>
            <h2 className="home-premium-section-title">Vue d'ensemble de l'activite</h2>
            <p className="home-premium-section-subtitle">
              Pilotage des indicateurs cles pour suivre la performance operationnelle.
            </p>
          </div>

          <div className="home-premium-stats-grid">
            {dashboardStats.map((stat) => (
              <article key={stat.id} className="home-premium-service-card home-premium-stat-item">
                <p className="home-premium-stat-label">{stat.label}</p>
                <strong className="home-premium-stat-value">{stat.value}</strong>
              </article>
            ))}
          </div>

          <article className="home-premium-detail-card">
            <h3 className="home-premium-service-title">Prochaine action recommandee</h3>
            <p className="home-premium-service-description">
              Traiter les devis en attente et valider le planning des evenements de septembre.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
