import React from "react";
import { useNavigate } from "react-router-dom";

const BadmintonPage = () => {
  const navigate = useNavigate();

  const exercises = [
    "🏃 Footwork drills – 10 min",
    "💥 Smash practice – 3 × 10 reps",
    "🎯 Drop shots – 3 × 10 reps",
    "🏸 Game simulation – 15 min",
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
          src="https://wordpresscdn.winzogames.com/prod/blog/wp-content/uploads/2024/08/26104807/PV-Sindhu-1536x1024-1.jpg"
          alt="Badminton"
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
            🏸 Badminton Exercises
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

export default BadmintonPage;
