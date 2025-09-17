import React, { useState } from "react";

const ImageUploader = () => {
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validar si es una imagen
    if (!file.type.startsWith("image/")) {
      setError("El archivo debe ser una imagen.");
      setImage(null);
      return;
    }

    setError("");
    setImage(URL.createObjectURL(file));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {image && (
        <div style={{ marginTop: "20px" }}>
          <h3>Vista previa:</h3>
          <img src={image} alt="preview" width="300px" />
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
