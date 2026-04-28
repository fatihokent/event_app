import { useEffect, useState } from "react";
import "../styles/services.css";

export default function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/gallery")
      .then(res => res.json())
      .then(setImages);
  }, []);

  return (
    <div className="gallery">
      {images.map(img => (
        <img key={img.id} src={img.image_url} />
      ))}
    </div>
  );
}