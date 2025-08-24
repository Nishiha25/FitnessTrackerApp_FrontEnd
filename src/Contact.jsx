import React from "react";
import { useNavigate } from "react-router-dom";

const Contact = ({ user }) => {
  const navigate = useNavigate();

  const goBackHome = () => {
    if (!user) return navigate("/login");
    if (user.role === "ADMIN") navigate("/admin");
    else if (user.role === "TRAINER") navigate("/trainer");
    else navigate("/home");
  };

  const containerStyle = {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f0f4f8",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#021848",
    lineHeight: "1.6",
    textAlign: "center",
  };

  const headingStyle = {
    textAlign: "center",
    marginBottom: "15px",
  };

  const infoStyle = {
    margin: "5px 0",
  };

  const buttonStyle = {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "16px",
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>📞 Contact</h2>
      <p style={infoStyle}>Fitness Tracker Application</p>
      <p style={infoStyle}>📧 Email: Nishi@fittrack.com</p>
      <p style={infoStyle}>☎️ Phone: +91 12345 67890</p>
      <p style={infoStyle}>Address: 123 Fitness Street, Your City</p>
      <button onClick={goBackHome} style={buttonStyle}>
        🏠 Back to Home
      </button>
    </div>
  );
};

export default Contact;
