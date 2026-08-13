import React, { useState, useEffect } from "react";
import { resolveImage } from "../services/api";

export default function ImageUploadField({ label, name, existingUrl, onChange }) {
  const [preview, setPreview] = useState(existingUrl ? resolveImage(existingUrl) : null);

  useEffect(() => {
    setPreview(existingUrl ? resolveImage(existingUrl) : null);
  }, [existingUrl]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    onChange(name, file);
  };

  return (
    <div>
      <label className="field-label">{label}</label>
      <div className="flex items-center gap-4">
        {preview ? (
          <img src={preview} alt="" className="w-20 h-20 object-cover border border-forest-200" />
        ) : (
          <div className="w-20 h-20 border border-dashed border-forest-200 flex items-center justify-center text-[10px] text-forest-400 text-center px-1">
            No image
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="text-sm text-forest-600 file:mr-3 file:py-2 file:px-4 file:border-0 file:text-xs file:font-semibold file:uppercase file:bg-forest-100 file:text-forest-800 hover:file:bg-forest-200"
        />
      </div>
    </div>
  );
}
