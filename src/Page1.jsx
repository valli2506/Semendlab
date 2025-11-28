import React, { useState } from "react";
import "./css/Page1.css";


const images = [
  "/img1.jpg",
  "/img2.jpg",
  "/img3.jpg"
];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="gallery-container">
      <h2 className="title">Student Project Gallery</h2>

      <div className="image-grid">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Project ${index + 1}`}
            className="gallery-img"
            onClick={() => setSelectedImage(src)}
          />
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setSelectedImage(null)}>
              &times;
            </span>
            <img src={selectedImage} alt="Large View" className="modal-img" />
          </div>
        </div>
      )}
    </div>
  );
}
