// import React from "react";
// import { Link } from "react-router-dom";
// import "./Hero.css";

// function Hero() {
//   return (
//     <section className="modern-hero">
//       <div className="hero-content">
//         <h1>
//           Grow Your <span>Green World</span> With Go Green 🌿
//         </h1>

//         <p>
//           Discover beautiful indoor, outdoor & decorative plants 
//           to transform your space into a peaceful paradise.
//         </p>

//         <div className="hero-buttons">
//           <Link to="/categories">
//             <button className="primary-btn">Explore Plants</button>
//           </Link>

//           <Link to="/about">
//             <button className="secondary-btn">Learn More</button>
//           </Link>
//         </div>
//       </div>

//       <div className="floating-leaf">🌿</div>
//       <div className="floating-leaf leaf2">🍃</div>
//     </section>
//   );
// }

// export default Hero;


import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="container-fluid d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "90vh",
        background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container">

        <h1
          className="display-4 fw-bold"
          style={{
            textShadow: "0 0 20px #00ffae",
            marginBottom: "20px",
          }}
        >
          Grow Your <span style={{ color: "#00ffae" }}>Green World</span> With Go
          Green 🌿
        </h1>

        <p
          className="lead"
          style={{
            maxWidth: "700px",
            margin: "auto",
            marginBottom: "30px",
            fontSize: "20px",
            color: "#dcdcdc",
          }}
        >
          Discover beautiful indoor, outdoor & decorative plants to transform
          your space into a peaceful paradise.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">

          <Link to="/categories">
            <button
              className="btn btn-lg"
              style={{
                background: "#00ffae",
                color: "#000",
                fontWeight: "bold",
                padding: "12px 30px",
                borderRadius: "30px",
                boxShadow: "0 0 15px #00ffae",
              }}
            >
              🌱 Explore Plants
            </button>
          </Link>

          <Link to="/about">
            <button
              className="btn btn-outline-light btn-lg"
              style={{
                padding: "12px 30px",
                borderRadius: "30px",
                boxShadow: "0 0 10px rgba(255,255,255,0.5)",
              }}
            >
              📖 Learn More
            </button>
          </Link>

        </div>
      </div>

      {/* Floating icons */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          fontSize: "40px",
          animation: "float 4s ease-in-out infinite",
        }}
      >
        🌿
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          fontSize: "35px",
          animation: "float 5s ease-in-out infinite",
        }}
      >
        🍃
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
}

export default Hero;