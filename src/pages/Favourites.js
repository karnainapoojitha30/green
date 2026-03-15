import React from "react";
import "./Favourites.css";

function Favourites({ favourites, removeFromFavourites }) {

  const clearAllFavourites = () => {
    favourites.forEach((plant) => {
      removeFromFavourites(plant.id);
    });
  };

  return (
    <div className="favourites">
      <h1>❤️ My Favourite Plants</h1>

      {/* Total Count */}
      {favourites.length > 0 && (
        <p className="fav-count">
          Total Favourites: {favourites.length}
        </p>
      )}

      {/* Clear All Button */}
      {favourites.length > 0 && (
        <button className="clear-btn" onClick={clearAllFavourites}>
          Clear All
        </button>
      )}

      {/* Empty Message */}
      {favourites.length === 0 ? (
        <p className="empty-text">No favourites added yet 🌿</p>
      ) : (
        <div className="fav-container">
          {favourites.map((plant) => (
            <div key={plant.id} className="fav-card">
              
              {/* Plant Image */}
              {plant.image && (
                <img src={plant.image} alt={plant.name} />
              )}

              <h3>{plant.name}</h3>
              <p>{plant.type}</p>

              <button
                className="remove-btn"
                onClick={() => removeFromFavourites(plant.id)}
              >
                Remove
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;