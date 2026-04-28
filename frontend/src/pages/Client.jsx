import { useEffect, useState } from "react";

export default function Client() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/quotes")
      .then(res => res.json())
      .then(setQuotes);
  }, []);

  return (
    <div>
      <h2>Mes demandes</h2>

      {quotes.map(q => (
        <div key={q.id}>
          <p>{q.message}</p>
          <strong>{q.status}</strong>
        </div>
      ))}
    </div>
  );
}