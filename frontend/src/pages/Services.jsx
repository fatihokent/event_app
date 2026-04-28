import { useEffect, useState } from "react";
import "../styles/services.css";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/services")
      .then(res => res.json())
      .then(setServices);
  }, []);

  return (
    <div className="services">
      {services.map(s => (
        <div className="card" key={s.id}>
          <img src={s.image || "https://via.placeholder.com/300"} />
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <strong>{s.price} DH</strong>
        </div>
      ))}
    </div>
  );
}