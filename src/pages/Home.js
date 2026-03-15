


import React from "react";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import indoor from "../components/Assets/indoor.jpg";
import outdoor from "../components/Assets/outdoor.jpg";
import decorative from "../components/Assets/decorative.jpg";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <section
        className="container py-5 text-center"
        style={{
          background: "linear-gradient(135deg,#f0fff4,#e6fff2)"
        }}
      >
        <h2 className="fw-bold mb-5">
          Explore Our Plant Categories 🌱
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg"
              style={{
                overflow: "hidden",
                borderRadius: "15px",
                transition: "transform 0.4s",
              }}
            >
              <img
                src={indoor}
                alt="Indoor"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4>Indoor Plants</h4>
                <p>Perfect for homes & offices.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg"
              style={{
                overflow: "hidden",
                borderRadius: "15px",
              }}
            >
              <img
                src={outdoor}
                alt="Outdoor"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4>Outdoor Plants</h4>
                <p>Beautify gardens & balconies.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg"
              style={{
                overflow: "hidden",
                borderRadius: "15px",
              }}
            >
              <img
                src={decorative}
                alt="Decorative"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h4>Decorative Plants</h4>
                <p>Add aesthetic elegance.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section
        className="py-5 text-center"
        style={{
          background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          color: "white"
        }}
      >
        <h2 className="fw-bold mb-5">Why Choose Go Green? 💚</h2>

        <div className="container">
          <div className="row g-4">

            <div className="col-md-3">
              <div
                className="p-4"
                style={{
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  boxShadow: "0 0 15px rgba(0,255,170,0.4)",
                }}
              >
                🌿 Wide Variety of Plants
              </div>
            </div>

            <div className="col-md-3">
              <div
                className="p-4"
                style={{
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  boxShadow: "0 0 15px rgba(0,255,170,0.4)",
                }}
              >
                🌙 Dark & Light Theme
              </div>
            </div>

            <div className="col-md-3">
              <div
                className="p-4"
                style={{
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  boxShadow: "0 0 15px rgba(0,255,170,0.4)",
                }}
              >
                ❤️ Favourites Feature
              </div>
            </div>

            <div className="col-md-3">
              <div
                className="p-4"
                style={{
                  backdropFilter: "blur(10px)",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "15px",
                  boxShadow: "0 0 15px rgba(0,255,170,0.4)",
                }}
              >
                💧 Smart Water Reminder
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section
        className="text-center py-5"
        style={{
          background: "linear-gradient(120deg,#a8ff78,#78ffd6)",
        }}
      >
        <h2 className="fw-bold mb-3">
          Start Your Green Journey Today 🌱
        </h2>

        <p className="mb-4">
          Bring freshness and positivity into your life.
        </p>

        <button
          className="btn btn-lg"
          style={{
            background: "#0f2027",
            color: "white",
            padding: "12px 35px",
            borderRadius: "30px",
            boxShadow: "0 0 15px rgba(0,0,0,0.4)",
          }}
        >
          Explore Now
        </button>
      </section> */}

      {/* Footer */}
    

    </div>
  );
}

export default Home;