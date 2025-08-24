import React from "react";
import { useNavigate } from "react-router-dom";
import "./TrainerHome.css";

const TrainerHome = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="trainer-home">
      <nav className="navbar">
        <h1 className="logo">Trainer Dashboard 🏋️‍♂️</h1>
        <div className="nav-right">
          <span className="welcome">Welcome, Coach {user?.username || "Trainer"}!</span>
          <button className="nav-btn" onClick={() => navigate("/profile")}>
            Profile 🧑
          </button>
          <button className="nav-btn logout" onClick={handleLogout}>
            Logout ⏏️
          </button>
        </div>
      </nav>
      <header className="trainer-header">
        <h2>Manage Your Training Programs 📅</h2>
        <p>Track members and assign workouts</p>
      </header>

      <div className="trainer-content">
        <div className="trainer-card">
          <h2>👥 Manage Members</h2>
          <p>View your assigned members and progress reports.</p>
        </div>
        <div className="trainer-card">
          <h2>📋 Workout Plans</h2>
          <p>Create and assign workout routines to members.</p>
        </div>
        <div className="trainer-card">
          <h2>📊 Progress Tracking</h2>
          <p>Monitor members’ fitness journey.</p>
        </div>
      </div>
    </div>
  );
};

export default TrainerHome;
