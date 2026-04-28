import { useState } from "react";
import "../styles/form.css";

export default function Quote() {
  const [form, setForm] = useState({});

  const submit = async (e) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:8000/api/quotes", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(form)
    });

    alert("Demande envoyée !");
  };

  return (
    <div className="form-container">
      <form className="form" onSubmit={submit}>
        <h2>Demande de devis</h2>

        <input placeholder="Nom" onChange={e => setForm({...form, name: e.target.value})}/>
        <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
        <input placeholder="Message" onChange={e => setForm({...form, message: e.target.value})}/>

        <input placeholder="Téléphone" onChange={e => setForm({...form, phone: e.target.value})}/>
        <input type="date" onChange={e => setForm({...form, event_date: e.target.value})}/>

        <textarea placeholder="Détails de votre événement"
          onChange={e => setForm({...form, message: e.target.value})}/>

        <button className="btn">Envoyer</button>
      </form>
    </div>
  );
}