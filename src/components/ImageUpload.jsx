import React, { useState } from "react";

function ImageUpload({ onImageSelected }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreview(event.target.result);
        if (onImageSelected) {
          onImageSelected(file, event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {preview && (
        <div>
          <img src={preview} alt="Preview" style={{ maxWidth: "200px", marginTop: "10px" }} />
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
