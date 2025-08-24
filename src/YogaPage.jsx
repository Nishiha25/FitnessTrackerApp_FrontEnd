import React from "react";
import { useNavigate } from "react-router-dom";

const YogaPage = () => {
  const navigate = useNavigate();

  const exercises = [
    "🧘 Sun Salutation – 5 rounds",
    "🌳 Tree Pose – 1 min each side",
    "🐶 Downward Dog – 2 min",
    "🛌 Child's Pose – 2 min",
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
          src="https://img.freepik.com/free-photo/young-woman-practicing-meditation_23-2149163296.jpg?semt=ais_hybrid&w=740&q=80" 
          alt="Yoga"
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
            🧘 Yoga Exercises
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

export default YogaPage;
