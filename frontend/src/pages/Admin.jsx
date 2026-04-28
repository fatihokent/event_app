import { useEffect, useState } from "react";

export default function Admin() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/quotes")
      .then(res => res.json())
      .then(setQuotes);
  }, []);

  const updateStatus = (id, status) => {
    fetch(`http://127.0.0.1:8000/api/quotes/${id}/status`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ status })
    }).then(() => window.location.reload());
  };

  return (
    <div>
      <h2>Admin</h2>

      {quotes.map(q => (
        <div key={q.id}>
          <p>{q.name} - {q.status}</p>

          <button onClick={() => updateStatus(q.id, "approved")}>
            Valider
          </button>

          <button onClick={() => updateStatus(q.id, "rejected")}>
            Refuser
          </button>
        </div>
      ))}
    </div>
  );
}