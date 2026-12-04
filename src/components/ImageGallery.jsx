import { useState } from "react";

export default function ImageGallery({ images = [], alt }) {
  const [active, setActive] = useState(0);
  const current = images[active] || images[0];

  return (
    <div className="gallery">
      <div className="gallery-main">
        {current && <img src={current} alt={alt} />}
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((src, i) => (
            <button
              key={src + i}
              className={i === active ? "thumb active" : "thumb"}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}