import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AdminGallery.css";

const AdminGallery = () => {
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Tattoo");   // NEW
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost:9090/api/admin/gallery/all");
      setImages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setError("Please select an image!");
      return;
    }

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("title", title);
    formData.append("category", category);          // NEW – send to backend

    try {
      setUploading(true);
      setError("");
      await axios.post(
        "http://localhost:9090/api/admin/gallery/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setTitle("");
      setCategory("Tattoo");
      setImageFile(null);
      setImagePreview(null);
      fetchImages();
    } catch (err) {
      console.error(err);
      setError("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="ink-splash-page">
      <h1>Artist Portfolio Upload</h1>
      <p>Upload designs with category for the public gallery.</p>

      <form
        onSubmit={handleSubmit}
        className="admin-gallery-form"
      >
        <div
          className="ink-dropzone"
          onClick={() => document.getElementById("fileInput").click()}
        >
          {imagePreview ? (
            <img src={imagePreview} alt="preview" className="preview" />
          ) : (
            <p>Click or Drop Image</p>
          )}
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            onChange={handleUpload}
            hidden
          />
        </div>

        <input
          type="text"
          placeholder="Image title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="admin-input"
        />

        {/* NEW category select */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="admin-input"
        >
          <option value="Tattoo">Tattoo</option>
          <option value="Sketch">Sketch</option>
          <option value="Piercing">Piercing</option>
        </select>

        <button
          type="submit"
          disabled={uploading}
          className="admin-upload-btn"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}

      {/* Display uploaded images */}
      <div className="gallery-grid" style={{ marginTop: "40px" }}>
        {images.map((img) => (
          <div className="gallery-card" key={img.id}>
            <img
              src={`data:image/jpeg;base64,${img.base64Image}`}
              alt={img.title || "Tattoo"}
            />
            <p>
              {img.title || "Untitled"}{" "}
              {img.category && (
                <span style={{ display: "block", fontSize: "12px", color: "#ccc" }}>
                  {img.category}
                </span>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGallery;
