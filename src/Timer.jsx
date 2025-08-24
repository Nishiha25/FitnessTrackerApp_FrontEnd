import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Timer = ({ user }) => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  const start = () => {
    if (!running) {
      setRunning(true);
      timerRef.current = setInterval(() => setTime(prev => prev + 1), 1000);
    }
  };

  const stop = () => {
    clearInterval(timerRef.current);
    setRunning(false);
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setRunning(false);
    setTime(0);
  };

  const formatTime = () => {
    const hrs = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = time % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const goBackHome = () => {
    if (!user) return navigate("/login");
    if (user.role === "ADMIN") navigate("/admin");
    else if (user.role === "TRAINER") navigate("/trainer");
    else navigate("/home");
  };

  const containerStyle = {
    maxWidth: "400px",
    margin: "30px auto",
    padding: "25px",
    borderRadius: "12px",
    backgroundColor: "#f0f4f8",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#021848",
    textAlign: "center",
  };

  const timeStyle = {
    fontSize: "48px",
    margin: "20px 0",
    fontWeight: "700",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "5px",
    backgroundColor: "#021848",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "16px",
  };

  return (
    <div style={containerStyle}>
      <h2>⏱ Stopwatch</h2>
      <h1 style={timeStyle}>{formatTime()}</h1>
      <div>
        <button onClick={start} style={buttonStyle}>
          Start ▶️
        </button>
        <button onClick={stop} style={buttonStyle}>
          Stop ⏸
        </button>
        <button onClick={reset} style={buttonStyle}>
          Reset 🔄
        </button>
      </div>
      <div style={{ marginTop: "20px" }}>
        <button onClick={goBackHome} style={{ ...buttonStyle, backgroundColor: "#16a34a" }}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};

export default Timer;
