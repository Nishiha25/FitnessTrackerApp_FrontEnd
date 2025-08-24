import React from "react";
import { useNavigate } from "react-router-dom";

const WeightTrainingPage = () => {
  const navigate = useNavigate();

  const exercises = [
    "🏋️ Squats – 3 sets × 12 reps",
    "🏋️ Bench Press – 3 sets × 10 reps",
    "🏋️ Deadlifts – 3 sets × 8 reps",
    "🏋️ Shoulder Press – 3 sets × 12 reps",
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
          src="https://media.istockphoto.com/id/942286558/photo/gym-woman-lifting-heavy-weights-in-gym.jpg?s=612x612&w=0&k=20&c=G53ey6Mfhw6bT6Ri4X-IS_sh2oZcprgiyD6M0wIxX_I=" // Place your image in public folder
          alt="Weight Training"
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
            🏋️ Weight Training Exercises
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

export default WeightTrainingPage;
