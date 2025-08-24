import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SettingsPage = ({ user }) => {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);

  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");

  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#1a1a2e" : "#a0bfed";
    document.body.style.color = darkMode ? "#fff" : "#000";
  }, [darkMode]);

  const handleProfileSave = () => {
    console.log("Updated info:", { username, email });
    alert("Profile updated!");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (newPass !== confirmPass) return alert("Passwords do not match!");
    console.log("Password changed:", { oldPass, newPass });
    alert("Password changed successfully!");
    setOldPass("");
    setNewPass("");
    setConfirmPass("");
  };

  const goBackHome = () => {
    if (!user) return navigate("/login");
    if (user.role === "ADMIN") navigate("/admin");
    else if (user.role === "TRAINER") navigate("/trainer");
    else navigate("/home");
  };

  const containerStyle = {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "25px",
    borderRadius: "12px",
    backgroundColor: darkMode ? "#2c2c54" : "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    fontFamily: "'Segoe UI', sans-serif",
    color: darkMode ? "#fff" : "#021848",
  };

  const sectionStyle = {
    marginBottom: "25px",
    paddingBottom: "15px",
    borderBottom: "1px solid #ccc",
  };

  const headingStyle = {
    marginBottom: "10px",
    fontSize: "20px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "500",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: darkMode ? "#4e4e8e" : "#021848",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "500",
    marginTop: "10px",
  };

  const checkboxStyle = {
    marginRight: "10px",
    transform: "scale(1.2)",
    cursor: "pointer",
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>⚙️ Settings</h1>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>💡 Appearance</h2>
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            style={checkboxStyle}
          />
          Enable Dark Mode
        </label>
      </section>

      <section style={sectionStyle}>
        <h2 style={headingStyle}>🧑 User Profile</h2>
        <label style={labelStyle}>Username:</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <label style={labelStyle}>Email:</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <button onClick={handleProfileSave} style={buttonStyle}>
          Save Changes 💾
        </button>
      </section>
      <section>
        <h2 style={headingStyle}>🔑 Change Password</h2>
        <form onSubmit={handlePasswordChange}>
          <label style={labelStyle}>Old Password:</label>
          <input
            type="password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
            style={inputStyle}
            required
          />
          <label style={labelStyle}>New Password:</label>
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            style={inputStyle}
            required
          />
          <label style={labelStyle}>Confirm Password:</label>
          <input
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            style={inputStyle}
            required
          />
          <button type="submit" style={buttonStyle}>
            Change Password
          </button>
        </form>
      </section>
      <div style={{ textAlign: "center" }}>
        <button onClick={goBackHome} style={{ ...buttonStyle, backgroundColor: "#16a34a" }}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;
