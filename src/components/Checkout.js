// import React from "react";

// function Checkout({ cart, setCart, orders, setOrders }) {

//   const placeOrder = () => {

//     setOrders([...orders, ...cart]);

//     setCart([]);

//     alert("Order Placed Successfully 🌿");

//   };

//   return (
//     <div className="container py-5">

//       <h1>Checkout</h1>

//       <h4>Select Payment Method</h4>

//       <button className="btn btn-success" onClick={placeOrder}>
//         Pay on Delivery
//       </button>

//       <button className="btn btn-primary ms-3">
//         UPI Payment
//       </button>

//       <button className="btn btn-dark ms-3">
//         Card Payment
//       </button>

//     </div>
//   );
// }

// export default Checkout;



import React from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, setCart, orders, setOrders }) {

  const navigate = useNavigate();

  const totalPrice = cart.reduce((total, item) => total + (item.price || 100), 0);

  const placeOrder = (paymentMode) => {

    const newOrder = {
      id: Date.now(),
      items: cart,
      paymentMode: paymentMode,
      total: totalPrice + 50,
      date: new Date().toLocaleString()
    };

    setOrders([...orders, newOrder]);
    setCart([]);

    alert("Order Placed Successfully 🌿");

    navigate("/orders");
  };

  return (
    <div className="container py-5">

      <h2>Checkout</h2>

      <div className="card p-4 shadow">

        <h4>Total Amount: ₹ {totalPrice + 50}</h4>

        <hr />

        <h5>Select Payment Method</h5>

        <button
          className="btn btn-primary m-2"
          onClick={() => placeOrder("UPI")}
        >
          Pay with UPI
        </button>

        <button
          className="btn btn-success m-2"
          onClick={() => placeOrder("Card")}
        >
          Credit / Debit Card
        </button>

        <button
          className="btn btn-warning m-2"
          onClick={() => placeOrder("Cash")}
        >
          Cash on Delivery
        </button>

      </div>

    </div>
  );
}

export default Checkout;