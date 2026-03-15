// import React, { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import plantsData from "../data/plantsData";   // ✅ fixed

// function PlantsPage({ addToFavourites, addToCart }) {

//   const navigate = useNavigate();
//   const [cart, setCart] = useState([]);

//   const { type } = useParams();
//   const plants = plantsData[type] || [];

//   const removeFromCart = (id) => {
//     setCart(cart.filter((item) => item.id !== id));
//   };

//   return (
//     <div className="container py-5">

//       <h1 className="text-center mb-4">{type} Plants 🌿</h1>

//       <div className="row g-4">

//         {plants.map((plant) => (

//           <div key={plant.id} className="col-md-3">

//             <div className="card shadow-sm h-100">

//               <img
//                 src={plant.image}
//                 alt={plant.name}
//                 className="card-img-top"
//                 style={{ height: "200px", objectFit: "cover" }}
//               />

//               <div className="card-body text-center">

//                 <h5>{plant.name}</h5>

//                 <p style={{ fontSize: "14px" }}>
//                   {plant.description}
//                 </p>

//                 <button
//                   className="btn btn-success"
//                   onClick={() => addToFavourites({ ...plant, type })}
//                 >
//                   ❤️ Add to Favourite
//                 </button>

//                 <br /><br />

//                 <button
//                   className="btn btn-primary"
//                   onClick={() => {
//                     addToCart(plant);
//                     navigate("/cart");
//                   }}
//                 >
//                   🛒 Add to Cart
//                 </button>

//               </div>

//             </div>

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

// export default PlantsPage;



import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import plantsData from "../data/plantsData";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function PlantsPage({ addToFavourites, addToCart }) {

  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const { type } = useParams();
  const plants = plantsData[type] || [];

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4">{type} Plants 🌿</h1>

      <div className="row g-4">

        {plants.map((plant) => (

          <div key={plant.id} className="col-md-3">

            <div className="card shadow-sm h-100">

              <img
                src={plant.image}
                alt={plant.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body text-center">

                <h5>{plant.name}</h5>

                <p style={{ fontSize: "14px" }}>
                  {plant.description}
                </p>

                {/* Add to Favourite */}
                <button
                  className="btn btn-success"
                  onClick={() => {
                    addToFavourites({ ...plant, type });
                    toast.success(`${plant.name} added to favourites ❤️`);
                  }}
                >
                  ❤️ Add to Favourite
                </button>

                <br /><br />

                {/* Add to Cart */}
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    addToCart(plant);
                    toast.info(`${plant.name} added to cart 🛒`);
                    navigate("/cart");
                  }}
                >
                  🛒 Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default PlantsPage;