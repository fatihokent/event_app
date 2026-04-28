import { useEffect, useState } from "react";
import { api } from "../../services/api";
import "../../styles/home-premium.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  event_date: "",
  service_id: "",
  message: "",
};

export default function Quote() {
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    api
      .getServices()
      .then((data) => {
        setServices(Array.isArray(data) ? data : []);
        setServicesError("");
      })
      .catch((err) => {
        setServicesError(err.message || "Impossible de charger les services.");
      })
      .finally(() => setServicesLoading(false));
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    setSent(false);

    try {
      await api.createQuote({
        ...form,
        service_id: form.service_id ? Number(form.service_id) : null,
      });
      setSent(true);
      setForm(initialForm);
    } catch (err) {
      setSubmitError(err.message || "Envoi impossible, veuillez reessayer.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="home-premium">
      <section className="home-premium-services">
        <div className="home-premium-container">
          <div className="home-premium-section-header">
            <span className="home-premium-section-tag">Demande de devis</span>
            <h2 className="home-premium-section-title">Parlons de votre evenement</h2>
          </div>
          {servicesLoading && <div className="home-premium-loader">Chargement des services...</div>}
          {servicesError && <p className="error">{servicesError}</p>}
          <form className="home-premium-form-card" onSubmit={onSubmit}>
            <input name="name" value={form.name} onChange={onChange} placeholder="Nom complet" required />
            <input name="email" value={form.email} onChange={onChange} placeholder="Email" type="email" required />
            <input name="phone" value={form.phone} onChange={onChange} placeholder="Telephone" required />
            <input name="event_date" value={form.event_date} onChange={onChange} type="date" required />
            <select name="service_id" value={form.service_id} onChange={onChange}>
              <option value="">Choisir un service</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Details du besoin, nombre d'invites, ville..."
              rows={5}
              required
            />
            <button className="home-premium-btn home-premium-btn-primary" type="submit">
              {submitting ? "Envoi..." : "Envoyer la demande"}
            </button>
          </form>
          {submitError && <p className="error">{submitError}</p>}
          {sent && <p className="success">Demande enregistree. Notre equipe vous recontacte rapidement.</p>}
        </div>
      </section>
    </div>
  );
}
