import React, { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:6001";

function NewPlantForm({ onAddPlant }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e) {
  e.preventDefault();

 fetch(`${API_URL}/plants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, image, price }),
  })
    .then((r) => r.json())
    .then((newPlant) => {
      onAddPlant(newPlant);
      setName("");
      setImage("");
      setPrice("");
    });
}

  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name"
        value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" name="image" placeholder="Image URL"
        value={image} onChange={(e) => setImage(e.target.value)} />
        <input type="number" name="price" step="0.01" placeholder="Price"
        value={price} onChange={(e) => setPrice(e.target.value)} />
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
