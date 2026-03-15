



// import React from "react";
// import { useNavigate } from "react-router-dom";

// function CartPage({ cart, removeFromCart }) {

//   const navigate = useNavigate();

//   const totalPrice = cart.reduce((total, item) => total + (item.price || 100), 0);

//   return (
//     <div className="container py-5">

//       <h1 className="mb-4">🛒 My Cart</h1>

//       {cart.length === 0 ? (
//         <h4>Your cart is empty 🌿</h4>
//       ) : (

//         <div className="row">

//           {/* LEFT SIDE - CART ITEMS */}
//           <div className="col-md-8">

//             {cart.map((item) => (

//               <div key={item.id} className="card mb-3 shadow-sm">

//                 <div className="row g-0 align-items-center">

//                   <div className="col-md-3">
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="img-fluid rounded-start"
//                       style={{ height: "120px", objectFit: "cover" }}
//                     />
//                   </div>

//                   <div className="col-md-6 p-3">

//                     <h5>{item.name}</h5>

//                     <p style={{ fontSize: "14px", color: "gray" }}>
//                       {item.description}
//                     </p>

//                     <h6>₹ {item.price || 100}</h6>

//                   </div>

//                   <div className="col-md-3 text-center">

//                     <button
//                       className="btn btn-danger"
//                       onClick={() => removeFromCart(item.id)}
//                     >
//                       Remove
//                     </button>

//                   </div>

//                 </div>

//               </div>

//             ))}

//           </div>


//           {/* RIGHT SIDE - ORDER SUMMARY */}

//           <div className="col-md-4">

//             <div className="card shadow p-4">

//               <h4>Order Summary</h4>

//               <hr />

//               <p>Items: {cart.length}</p>

//               <p>Delivery Fee: ₹40</p>

//               <p>Platform Fee: ₹10</p>

//               <hr />

//               <h5>Total: ₹ {totalPrice + 50}</h5>

//               <button
//                 className="btn btn-success w-100 mt-3"
//                 onClick={() => navigate("/checkout")}
//               >
//                 Proceed to Checkout
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// }

// export default CartPage;



import React from "react";
import { useNavigate } from "react-router-dom";

function CartPage({ cart, removeFromCart }) {

  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + (item.price || 100),
    0
  );

  return (
    <div className="container py-5" style={{ minHeight: "80vh" }}>

      <h1 className="mb-4">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center "  style={{ marginTop: "250px" }}>
          <h4>Your cart is empty 🌿</h4>

          <button
            className="btn btn-success mt-3"
            onClick={() => navigate("/plants/indoor")}
          >
            Browse Plants
          </button>
        </div>
      ) : (

        <div className="row">

          {/* CART ITEMS */}
          <div className="col-md-8">

            {cart.map((item) => (

              <div key={item.id} className="card mb-3 shadow-sm">

                <div className="row g-0 align-items-center">

                  <div className="col-md-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded-start"
                      style={{ height: "120px", objectFit: "cover" }}
                    />
                  </div>

                  <div className="col-md-6 p-3">

                    <h5>{item.name}</h5>

                    <p style={{ fontSize: "14px", color: "gray" }}>
                      {item.description}
                    </p>

                    <h6>₹ {item.price || 100}</h6>

                  </div>

                  <div className="col-md-3 text-center">

                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* ORDER SUMMARY */}
          <div className="col-md-4">

            <div className="card shadow p-4">

              <h4>Order Summary</h4>

              <hr />

              <p>Items: {cart.length}</p>

              <p>Delivery Fee: ₹40</p>

              <p>Platform Fee: ₹10</p>

              <hr />

              <h5>Total: ₹ {totalPrice + 50}</h5>

              <button
                className="btn btn-success w-100 mt-3"
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default CartPage;