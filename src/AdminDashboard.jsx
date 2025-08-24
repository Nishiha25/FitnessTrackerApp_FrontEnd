import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const AdminDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      <nav className="navbar">
        <h1 className="logo">Admin Dashboard 👨‍💻</h1>
        <div className="nav-right">
          <span className="welcome">Welcome, {user?.username || "Admin"}!</span>
          <button className="nav-btn" onClick={() => navigate("/profile")}>
            Profile 🧑
          </button>
          <button className="nav-btn logout" onClick={handleLogout}>
            Logout ⏏️
          </button>
        </div>
      </nav>


      <header className="admin-header">
        <h2>Manage Your Fitness Platform</h2>
        <p>Access all administrative tools below ⬇️</p>
      </header>

      <div className="admin-content">
        <div className="admin-card">
          <h2>📊 User Management</h2>
          <p>View, edit, and manage users.</p>
        </div>
        <div className="admin-card">
          <h2>🏋️ Training Plans</h2>
          <p>Create and manage workout programs.</p>
        </div>
        <div className="admin-card">
          <h2>📅 Bookings</h2>
          <p>Track and manage workout sessions.</p>
        </div>
        <div className="admin-card">
          <h2>⚙️ Settings</h2>
          <p>Configure application preferences.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
