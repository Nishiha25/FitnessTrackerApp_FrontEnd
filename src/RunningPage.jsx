import React from "react";
import { useNavigate } from "react-router-dom";

const RunningPage = () => {
  const navigate = useNavigate();

  const exercises = [
    "🏃 5 min warm-up jog",
    "⚡ Interval sprints: 30s fast / 1 min slow × 5",
    "🚶 Cool-down 5 min walk",
    "🧘 Stretching: hamstrings, calves, quads",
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
          src="https://media1.popsugar-assets.com/files/thumbor/33gnyccQ9YyslBgtOp7dxXW_S3Y=/fit-in/792x572/top/filters:format_auto():upscale()/2021/08/04/907/n/1922729/e5c4c2c292a162a2_GettyImages-1234446102.jpg"
          alt="Running"
          style={{ width: "100%", height: "250px", objectFit:"contain" }}
        />
        <div style={{ padding: "20px" }}>
          <h2
            style={{
              textAlign: "center",
              color: "#021848",
              marginBottom: "15px",
            }}
          >
            🏃 Running Exercises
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

export default RunningPage;
