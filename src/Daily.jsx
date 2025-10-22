
import React from "react";

function Daily() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px 20px",
        color: "#1a115f",
      }}
    >
     
      <h1
        style={{
          fontSize: "54px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Daily Dose of Nutrition
      </h1>

      <p
        style={{
          maxWidth: "800px",
          margin: "0 auto 10px",
          fontSize: "18px",
          lineHeight: "1.6",
          color: "#444",
        }}
      >
        Milky Mist is dedicated to spreading the daily dose of nutrition - all
        day, every day. From being the initial ingredient to delivering the
        finishing touch, we make sure our products add the nutritional value you
        deserve.
      </p>

      <p
        style={{
          fontSize: "18px",
          fontWeight: "600",
          marginBottom: "30px",
          color: "#333",
        }}
      >
        With our range of 400+ SKU's, we're committed to making India, a healthy
        India.
      </p>

      <button
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "10px 25px",
          fontSize: "16px",
          fontWeight: "600",
          transition: "all 0.3s ease",
        }}
        onMouseOver={(e) => {
          e.target.style.background = "#3780efff";
          e.target.style.color = "white";
        }}
        onMouseOut={(e) => {
          e.target.style.background = "white";
          e.target.style.color = "black";
        }}
      >
        View all products
      </button>
    </div>
  );
}

export default Daily;

