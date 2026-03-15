import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {

  const categories = [
    "indoor",
    "outdoor",
    "decorative",
    "medicinal",
    "succulent"
  ];

  return (
    <div className="container py-5">

      <h1 className="text-center mb-5">
        🌿 Welcome to GoGreen Dashboard
      </h1>

      <div className="row">

        {categories.map((cat,index)=>(
          <div key={index} className="col-md-3 mb-4">

            <div className="card text-center shadow">

              <div className="card-body">

                <h4>{cat} Plants</h4>

                <Link to={`/plants/${cat}`}>
                  <button className="btn btn-success mt-2">
                    View Plants
                  </button>
                </Link>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Dashboard;