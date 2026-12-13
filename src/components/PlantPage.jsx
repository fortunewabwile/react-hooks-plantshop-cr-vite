import React, { useState, useEffect } from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:6001";

function PlantPage() {
  const [plants, setPlants] = useState([]);
  const [search, setSearch] = useState("");
// Fetch all plants when the page loads
useEffect(() => {
  fetch(`${API_URL}/plants`)
    .then((r) => r.json())
    .then((data) => setPlants(data));
}, []);
// Post the new plant, then add it to state
function handleAddPlant(newPlant) {
  setPlants([...plants, newPlant]);
}
// Show only plants whose name matches the search text
const filteredPlants = plants.filter((plant) =>
plant.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <main>
      <NewPlantForm onAddPlant={handleAddPlant} />
      <Search search={search} onSearchChange={setSearch} />
      <PlantList plants={filteredPlants} />
    </main>
  );
}

export default PlantPage;
