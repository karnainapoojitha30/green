import React from "react";
import { useParams } from "react-router-dom";
import plantsData from "../data/plantsData";

function ViewPlants() {

  const { type } = useParams();   // indoor, outdoor, etc
  const plants = plantsData[type];

  return (
    <div>
      <h1>{type} Plants</h1>

      <div className="plants-container">

        {plants.map((plant) => (
          <div key={plant.id} className="plant-card">

            <img src={plant.image} alt={plant.name} />

            <h3>{plant.name}</h3>
            <p>{plant.description}</p>
            <p>₹{plant.price}</p>

          </div>
        ))}

      </div>
    </div>
  );
}

export default ViewPlants;