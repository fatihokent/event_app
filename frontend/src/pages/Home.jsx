import "../styles/home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Créez des événements inoubliables</h1>
          <p>Nous organisons vos mariages, conférences et soirées privées</p>
          <Link to="/quote" className="btn">Demander un devis</Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section container">
        <h2>Nos Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <img src="https://source.unsplash.com/400x300/?wedding"/>
            <h3>Mariage</h3>
            <p>Organisation complète de mariage</p>
          </div>

          <div className="service-card">
            <img src="https://source.unsplash.com/400x300/?conference"/>
            <h3>Conférence</h3>
            <p>Événements professionnels</p>
          </div>

          <div className="service-card">
            <img src="https://source.unsplash.com/400x300/?party"/>
            <h3>Soirée privée</h3>
            <p>Moments uniques et festifs</p>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section why">
        <div className="container">
          <h2>Pourquoi nous choisir ?</h2>
          <div className="why-grid">
            <div>✔ Expertise</div>
            <div>✔ Créativité</div>
            <div>✔ Organisation parfaite</div>
          </div>
        </div>
      </section>
    </>
  );
}