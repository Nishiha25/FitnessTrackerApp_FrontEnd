import React, { useState } from "react";
import "./FitnessLogin.css"; 

const FitnessRegister = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "MEMBER",
    joinDate: new Date().toISOString().split("T")[0],
  });

  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const res = await fetch("http://localhost:8081/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      const createdUser = await res.json();
      alert("🎉 Registration Successful! You can now log in.");
      setFormData({
        username: "",
        email: "",
        password: "",
        role: "MEMBER",
        joinDate: new Date().toISOString().split("T")[0],
      });
      if (onRegister) onRegister(createdUser);
    } else {
      const errorText = await res.text();
      setErrorMsg(errorText || "Registration failed❌");
    }
  };

  return (
    <div className="fitness-login-page">
      <div className="login-left">
        <img
          src="https://images.unsplash.com/photo-1554288243-0a0b1de9f6b3"
          alt=""
          className="login-image"
        />
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <h2>Create Account🤸🏻‍♀️</h2>
            <p>Join us and track your fitness journey⏳</p>
          </div>
          <form className="login-form" onSubmit={handleRegister}>
            <input
              className="login-input"
              type="text"
              name="username"
              placeholder="👤 Username"
              value={formData.username}
              required
              onChange={handleChange}
            />
            <input
              className="login-input"
              type="email"
              name="email"
              placeholder="📧 Email"
              value={formData.email}
              required
              onChange={handleChange}
            />
            <input
              className="login-input"
              type="password"
              name="password"
              placeholder="🔑 Password"
              value={formData.password}
              required
              onChange={handleChange}
            />
            <select
              className="login-input"
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="MEMBER">🏃 Member</option>
              <option value="TRAINER">🙎 Trainer</option>
            </select>
            <button type="submit" className="login-button">
              Register
            </button>
            {errorMsg && <div className="login-error">{errorMsg}</div>}
          </form>
          <div className="login-footer">
            Already have an account?⁉️ <a href="/login">Login⬅️</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FitnessRegister;
