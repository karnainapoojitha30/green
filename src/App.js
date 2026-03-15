// import React, { useState } from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Categories from "./pages/Categories";
// import WaterReminder from "./pages/WaterReminder";
// import Favourites from "./pages/Favourites";
// import Contact from "./pages/Contact";
// import LoginForm from "./pages/LoginForm";
// import SignupForm from "./pages/SignupForm";
// import PlantsPage from "./pages/PlantsPage";
// import Dashboard from "./components/Dashboard"
// import CartPage from "./components/CartPage";
// import Checkout from "./components/Checkout";
// import Orders from "./components/Orders";



// function App() {
//   const [theme, setTheme] = useState("light");
//   const [favourites, setFavourites] = useState([]);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const [cart, setCart] = useState([]);
//   const [orders, setOrders] = useState([]);


//   const logout = () => {
//     setIsLoggedIn(false);
//   };

//   const addToCart = (plant) => {
//     setCart([...cart, plant]);
//   };

//   const removeFromCart = (id) => {
//     setCart(cart.filter((item) => item.id !== id));
//   };

//   const toggleTheme = () => {
//     const newTheme = theme === "light" ? "dark" : "light";
//     setTheme(newTheme);
//     document.body.className = newTheme;
//   };



//   // Add to favourites
//   // const addToFavourites = (plant) => {
//   //   if (!favourites.find((item) => item.id === plant.id)) {
//   //     setFavourites([...favourites, plant]);
//   //   }
//   // };
//   const addToFavourites = (plant) => {

//     const alreadyExists = favourites.find(
//       (item) => item.id === plant.id
//     );

//     if (!alreadyExists) {
//       setFavourites([...favourites, plant]);
//     }

//   };

//   // Remove from favourites
//   const removeFromFavourites = (id) => {
//     setFavourites(favourites.filter((item) => item.id !== id));
//   };

//   return (
//     <div className={`app ${theme}`}>
//       <Navbar
//         toggleTheme={toggleTheme}
//         theme={theme}
//         isLoggedIn={isLoggedIn}
//         cart={cart}
//         logout={logout}
//       />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />

//         <Route
//           path="/categories"
//           element={<Categories addToFavourites={addToFavourites} />}
//         />
//         <Route
//           path="/plants/:type"
//           element={
//             <PlantsPage addToFavourites={addToFavourites} />
//           }
//         />
//         <Route
//           path="/favourites"
//           element={
//             <Favourites
//               favourites={favourites}
//               removeFromFavourites={removeFromFavourites}
//             />
//           }
//         />
//         <Route path="/dashboard" element={<Dashboard />} />

//         <Route
//           path="/cart"
//           element={
//             <CartPage
//               cart={cart}
//               removeFromCart={removeFromCart}
//             />
//           }
//         />

//         <Route
//           path="/checkout"
//           element={
//             <Checkout
//               cart={cart}
//               setCart={setCart}
//               orders={orders}
//               setOrders={setOrders}
//             />
//           }
//         />

//         <Route
//           path="/orders"
//           element={<Orders orders={orders} />}
//         />

//         <Route path="/reminder" element={<WaterReminder />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route
//           path="/login"
//           element={<LoginForm setIsLoggedIn={setIsLoggedIn} />}
//         />
//         <Route path="/signup" element={<SignupForm />} />
//         <Route path="/plants/:type" element={<PlantsPage />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;



import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Categories from "./pages/Categories";
import WaterReminder from "./pages/WaterReminder";
import Favourites from "./pages/Favourites";
import Contact from "./pages/Contact";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";
import PlantsPage from "./pages/PlantsPage";

import Dashboard from "./components/Dashboard";
import CartPage from "./components/CartPage";
import Checkout from "./components/Checkout";
import Orders from "./components/Orders";
import ViewPlants from "./components/ViewPlants";

function App() {

  const [theme, setTheme] = useState("light");
  // const [favourites, setFavourites] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);


  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem("favourites");
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  // Logout
  const logout = () => {
    setIsLoggedIn(false);
    window.location.href = "/"
  };

  // Add to Cart
  const addToCart = (plant) => {
    setCart([...cart, plant]);
  };

  // Remove from Cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.className = newTheme;
  };

  // Add to Favourites
  // const addToFavourites = (plant) => {
  //   const alreadyExists = favourites.find(
  //     (item) => item.id === plant.id
  //   );

  //   if (!alreadyExists) {
  //     setFavourites([...favourites, plant]);
  //   }
  // };

  const addToFavourites = (plant) => {
    if (!favourites.find((item) => item.id === plant.id)) {
      setFavourites([...favourites, plant]);
    }
  };

  // Remove from Favourites
  // const removeFromFavourites = (id) => {
  //   setFavourites(favourites.filter((item) => item.id !== id));
  // };

  const removeFromFavourites = (id) => {
    setFavourites(favourites.filter((plant) => plant.id !== id));
  };

  return (
    <div className={`app ${theme}`}>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

      <Navbar
        toggleTheme={toggleTheme}
        theme={theme}
        isLoggedIn={isLoggedIn}
        cart={cart}
        logout={logout}
      />

      <div className="main-content">  <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route
          path="/categories"
          element={<Categories addToFavourites={addToFavourites} />}
        />

        {/* Plants Page */}
        <Route
          path="/plants/:type"
          element={
            <PlantsPage
              addToFavourites={addToFavourites}
              addToCart={addToCart}
            />
          }
        />

        {/* Favourites */}
        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              removeFromFavourites={removeFromFavourites}
            />
          }
        />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              removeFromCart={removeFromCart}
            />
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              setCart={setCart}
              orders={orders}
              setOrders={setOrders}
            />
          }
        />

        {/* Orders */}
        <Route
          path="/orders"
          element={<Orders orders={orders} />}
        />

        <Route path="/reminder" element={<WaterReminder />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/login"
          element={<LoginForm setIsLoggedIn={setIsLoggedIn} />}
        />

        <Route path="/signup" element={<SignupForm />} />
        <Route path="/plants/:type" element={<ViewPlants />} />

      </Routes>
      </div>


        <Footer />

    </div>
  );
}

export default App;