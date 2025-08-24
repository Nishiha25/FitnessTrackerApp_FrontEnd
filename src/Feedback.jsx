import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Feedback = ({ user }) => {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(feedback); 
    setSubmitted(true);
    setFeedback("");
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
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#f0f4f8",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#021848",
  };

  const headingStyle = {
    textAlign: "center",
    marginBottom: "15px",
  };

  const textareaStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginBottom: "10px",
    fontSize: "14px",
    resize: "vertical",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#021848",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  };

  const successMessageStyle = {
    color: "green",
    marginBottom: "10px",
    textAlign: "center",
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>💬 Feedback</h2>
      {submitted && <p style={successMessageStyle}>Thank you for your feedback!</p>}
      <form onSubmit={handleSubmit}>
        <textarea
          style={textareaStyle}
          placeholder="Enter your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          rows="6"
          required
        />
        <button type="submit" style={buttonStyle}>
          Submit
        </button>
      </form>

      <div style={{ textAlign: "center" }}>
        <button onClick={goBackHome} style={{ ...buttonStyle, backgroundColor: "#16a34a" }}>
          🏠 Back to Home
        </button>
      </div>
    </div>
  );
};

export default Feedback;
