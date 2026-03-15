


import React from "react";

function Orders({ orders }) {
  return (
    <div>
      <div
        className="container pt-5"
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#d4fc79 0%, #96e6a1 100%)",
        }}
      >
        <h1
          className="text-center mb-5 fw-bold"
          style={{
            color: "#0a3d2e",
            textShadow: "0 3px 10px rgba(0,0,0,0.2)",
          }}
        >
          🌿 My Plant Orders
        </h1>

        {orders.length === 0 ? (
          <div className="text-center">
            <h3>No orders yet 😢</h3>
            <p>Start your green journey by ordering plants!</p>
          </div>
        ) : (
          <div className="row g-4">
            {orders.map((order) => (
              <div key={order.id} className="col-md-6 col-lg-4">

                <div
                  className="card h-100"
                  style={{
                    borderRadius: "15px",
                    border: "none",
                    backdropFilter: "blur(10px)",
                    background:
                      "rgba(255,255,255,0.8)",
                    boxShadow:
                      "0 8px 25px rgba(0,0,0,0.2)",
                    transition: "0.3s",
                  }}
                >

                  {/* Card Body */}
                  <div className="card-body">

                    <h5
                      style={{
                        fontWeight: "bold",
                        color: "#1b5e20",
                      }}
                    >
                      Order ID: #{order.id}
                    </h5>

                    <p style={{ fontSize: "14px" }}>
                      📅 {order.date}
                    </p>

                    <span
                      className="badge bg-success mb-3"
                      style={{ fontSize: "13px" }}
                    >
                      Delivered
                    </span>

                    <hr />

                    <h6 className="mb-2">Ordered Plants</h6>

                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex align-items-center mb-2"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: "45px",
                            height: "45px",
                            objectFit: "cover",
                            borderRadius: "8px",
                            marginRight: "10px",
                          }}
                        />

                        <span>{item.name}</span>
                      </div>
                    ))}

                    <hr />

                    <p>
                      💳 Payment Mode:{" "}
                      <strong>{order.paymentMode}</strong>
                    </p>

                    <h5 style={{ color: "#2e7d32" }}>
                      Total: ₹{order.total}
                    </h5>

                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;