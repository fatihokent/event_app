import { Link } from "react-router-dom";
import "../../styles/home-premium.css";

export default function About() {
  return (
    <div className="home-premium">
      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">A propos</span>
            <h2 className="home-premium-section-title">
              Une equipe orientee qualite, execution et transparence
            </h2>
            <p className="home-premium-section-subtitle">
              EventApp accompagne ses clients de la conception au debrief final avec des
              retroplannings fiables et une coordination terrain maitrisee.
            </p>
          </div>

          <div className="home-premium-services-grid">
            <article className="home-premium-service-card">
              <div className="home-premium-service-icon">🎯</div>
              <h3 className="home-premium-service-title">Conseil strategique</h3>
              <p className="home-premium-service-description">
                Positionnement, budget et experience participant alignes avec vos objectifs.
              </p>
            </article>
            <article className="home-premium-service-card">
              <div className="home-premium-service-icon">🎨</div>
              <h3 className="home-premium-service-title">Direction artistique</h3>
              <p className="home-premium-service-description">
                Theme visuel coherent, scenographie moderne et storytelling de marque.
              </p>
            </article>
            <article className="home-premium-service-card">
              <div className="home-premium-service-icon">🛠️</div>
              <h3 className="home-premium-service-title">Production terrain</h3>
              <p className="home-premium-service-description">
                Coordination complete des intervenants, timing et qualite de service.
              </p>
            </article>
          </div>

          <div className="home-premium-center-row">
            <Link to="/quote" className="home-premium-btn home-premium-btn-primary">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
