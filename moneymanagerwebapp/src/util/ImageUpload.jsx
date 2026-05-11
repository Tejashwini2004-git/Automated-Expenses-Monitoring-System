import React, { useState } from "react";
import { API_ENDPOINTS } from "./apiEndpoints.js"; // Make sure this points to your correct Cloudinary URL

const UPLOAD_PRESET = "moneymanager"; // Must be unsigned

const ImageUpload = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile)); // preview before upload
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first!");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await fetch(API_ENDPOINTS.UPLOAD_IMAGE, {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || res.statusText);
      }

      // Show uploaded image URL
      setPreviewUrl(data.secure_url);
      alert("Image uploaded successfully!");
    } catch (err) {
      console.error("Cloudinary upload failed:", err.message);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div
      style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}
    >
      <h2>Upload Profile Image</h2>

      <input type="file" accept="image/*" onChange={handleFileChange} />
      <br />
      <br />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Preview"
          style={{
            width: "200px",
            height: "200px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      )}
      <br />
      <br />

      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
    </div>
  );
};

export default ImageUpload;
