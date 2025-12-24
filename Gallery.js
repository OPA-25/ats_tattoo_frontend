import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Gallery.css";

const categories = ["All", "Tattoo", "Sketch", "Piercing"];

function Gallery() {
  const [images, setImages] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/admin/gallery/all")
      .then((res) => setImages(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredImages =
    filter === "All"
      ? images
      : images.filter((img) => img.category === filter);

  return (
    <div className="ink-page">
      <h2>ATS Studio Gallery</h2>

      {/* Ink stamp style category filter */}
      <div className="ink-stamps">
        {categories.map((cat) => (
          <div
            key={cat}
            className={`stamp ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredImages.length === 0 ? (
          <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
            No images found in this category.
          </p>
        ) : (
          filteredImages.map((img) => (
            <div key={img.id} className="gallery-card">
              <img
                src={`data:image/jpeg;base64,${img.base64Image}`}
                alt={img.title}
              />
              <p>
                {img.title}{" "}
                {img.category && (
                  <span style={{ fontSize: "12px", color: "#ccc" }}>
                    ({img.category})
                  </span>
                )}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Gallery;
