import React from "react";
import "./Categories.css";
import { useNavigate } from "react-router-dom";
import indoor from "../components/Assets/indoor2.jpg";
import outdoor from "../components/Assets/out1.jpg";
import decorative from "../components/Assets/dec1.jpg";
import medicinal from "../components/Assets/medi.jpg";
import fast from "../components/Assets/fast1.jpg";
import succulent from "../components/Assets/succ.jpg";

function Categories() {

  const navigate = useNavigate();

  const plantCategories = [
    {
      id: 1,
      title: "Indoor Plants",
      image: indoor,
      type: "indoor",
    },
    {
      id: 2,
      title: "Outdoor Plants",
      image: outdoor,
      type: "outdoor",
    },
    {
      id: 3,
      title: "Decorative Plants",
      image: decorative,
      type: "decorative",
    },
    {
      id: 4,
      title: "Medicinal Plants",
      image: medicinal,
      type: "medicinal",
    },
    {
      id: 5,
      title: "Fast Growing Plants",
      image: fast,
      type: "fast",
    },
    {
      id: 6,
      title: "Succulents",
      image: succulent,
      type: "succulent",
    },
  ];

  return (
    <div className="categories-page">
      <div className="categories-hero">
        <h1>Explore Plant Categories 🌿</h1>
        <p>Find the perfect green companion for your space</p>
      </div>

      <div className="categories-container">
        {plantCategories.map((category) => (
          <div key={category.id} className="category-card">
            <img src={category.image} alt={category.title} />

            <div className="card-content">
              <h2>{category.title}</h2>

              <button
                className="view-btn"
                onClick={() => navigate(`/plants/${category.type}`)}
              >
                View Plants
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;