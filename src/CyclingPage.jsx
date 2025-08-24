import React from "react";
import { useNavigate } from "react-router-dom";

const CyclingPage = () => {
  const navigate = useNavigate();

  const exercises = [
    "🚴 5 min warm-up easy ride",
    "⚡ 10 min moderate pace",
    "🏎️ 5 × 1 min sprints with 1 min rest",
    "🚶 5 min cool-down",
  ];

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#f9f9fb",
          borderRadius: "15px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
          overflow: "hidden",
        }}
      >
        <img
          src="https://www.fasttalklabs.com/wp-content/uploads/2023/02/boulderjuniorcycling1.jpg" 
          alt="Cycling"
          style={{ width: "100%", height: "250px", objectFit: "contain" }}
        />
        <div style={{ padding: "20px" }}>
          <h2
            style={{
              textAlign: "center",
              color: "#021848",
              marginBottom: "15px",
            }}
          >
            🚴 Cycling Exercises
          </h2>
          <ul style={{ paddingLeft: "20px", marginBottom: "20px" }}>
            {exercises.map((ex, idx) => (
              <li key={idx} style={{ marginBottom: "10px", fontSize: "16px" }}>
                {ex}
              </li>
            ))}
          </ul>
          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => navigate("/home")}
              style={{
                padding: "12px 24px",
                backgroundColor: "#021848",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0433a0")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#021848")}
            >
              ⬅ Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CyclingPage;
