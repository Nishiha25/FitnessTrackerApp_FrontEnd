import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FitnessLogin.css";

const FitnessLogin = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("MEMBER"); 
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const defaultAdmin = {
    email: "Nishi@fitness.com",
    password: "Nishi13",
    role: "ADMIN",
    username: "Admin",
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email === defaultAdmin.email && password === defaultAdmin.password) {
      alert("✅ Admin Login Successful! Welcome back.");
      onLogin(defaultAdmin);
      navigate("/admin");
      return;
    }

    try {
      const res = await fetch("http://localhost:8081/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setErrorMsg(errorText || "Login failed ❌");
        return;
      }

      const user = await res.json();
      if (user.role !== role) {
        setErrorMsg(
          `❌ Role mismatch! You registered as ${user.role}, but tried logging in as ${role}.`
        );
        return;
      }

      setErrorMsg("");
      alert(`✅ Login Successful as ${role}! Welcome back.`);
      onLogin(user);

      if (role === "TRAINER") navigate("/trainer");
      else navigate("/home");
    } catch (err) {
      setErrorMsg("⚠️ Network error. Try again.");
    }
  };

  const handleAdminLoginClick = () => {
    setEmail(defaultAdmin.email);
    setPassword(defaultAdmin.password);
    setRole("ADMIN");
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
            <h2>Welcome Back ⏱</h2>
            <p>Log in to track your workouts!📈</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <input
              className="login-input"
              type="email"
              placeholder="📧 Email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="login-input"
              type="password"
              placeholder="🔑 Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <select
              className="login-input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="MEMBER">🏃 Member</option>
              <option value="TRAINER">🙎 Trainer</option>
              <option value="ADMIN">🛠 Admin</option>
            </select>

            <button type="submit" className="login-button">
              Login
            </button>

            {errorMsg && <div className="login-error">{errorMsg}</div>}
          </form>

          
          <button
            className="admin-login-button"
            onClick={handleAdminLoginClick}
          >
            Admin Login 
          </button>

          <div className="login-footer">
            Don't have an account?⁉️ <a href="/register">Register➡️</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FitnessLogin;
