import { useEffect, useState } from "react";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getGallery()
      .then((data) => {
        setGallery(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Impossible de charger la galerie.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-premium">
      <section className="home-premium-events">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Galerie</span>
            <h2 className="home-premium-section-title">Un apercu visuel de nos productions</h2>
          </div>
          {loading && <div className="home-premium-loader">Chargement de la galerie...</div>}
          {error && <p className="error">{error}</p>}
          {!loading && !error && gallery.length === 0 && <p className="home-premium-loader">Aucune image disponible.</p>}
          <div className="home-premium-services-grid">
            {gallery.map((item, index) => (
              <article
                key={item.id}
                className="home-premium-service-card"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <img
                  className="home-premium-thumb"
                  src={item.image_url || "https://via.placeholder.com/800x500?text=Galerie"}
                  alt={item.title}
                />
                <h3 className="home-premium-service-title">{item.title || "Realisation EventApp"}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
