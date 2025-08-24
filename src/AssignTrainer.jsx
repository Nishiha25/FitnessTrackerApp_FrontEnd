import React, { useEffect, useState } from "react";

const AssignTrainer = ({ user }) => {
  const [trainers, setTrainers] = useState([]);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/trainers")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTrainers(data);
        } else if (data.trainers && Array.isArray(data.trainers)) {
          setTrainers(data.trainers);
        } else {
          setTrainers([]);
        }
      })
      .catch(() => setTrainers([]))
      .finally(() => setLoading(false));
  }, []);

  const handleAssign = () => {
    if (!selectedTrainer) {
      setMessage("⚠️ Please select a trainer before assigning.");
      return;
    }

    setAssigning(true);
    fetch("http://localhost:8081/api/members/assign-trainer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memberId: user.id, trainerId: selectedTrainer }),
    })
      .then((res) => {
        if (res.ok) {
          setMessage("✅ Trainer assigned successfully!");
        } else {
          setMessage("❌ Failed to assign trainer. Please try again.");
        }
      })
      .catch(() => setMessage("❌ Server error. Try again later."))
      .finally(() => setAssigning(false));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Choose Your Trainer 👨‍🏫</h2>

      {loading ? (
        <p style={styles.info}>Loading trainers...</p>
      ) : trainers.length === 0 ? (
        <p style={styles.info}>No trainers available at the moment.</p>
      ) : (
        <ul style={styles.list}>
          {trainers.map((trainer) => (
            <li key={trainer.id} style={styles.card}>
              <label style={styles.label}>
                <input
                  type="radio"
                  name="trainer"
                  value={trainer.id}
                  onChange={() => setSelectedTrainer(trainer.id)}
                  style={styles.radio}
                />
                <div>
                  <strong>{trainer.username}</strong> <br />
                  <span style={styles.subtext}>{trainer.specialization}</span>
                </div>
              </label>
            </li>
          ))}
        </ul>
      )}

      {message && <p style={styles.message}>{message}</p>}

      <button
        style={{
          ...styles.button,
          backgroundColor: assigning ? "#555" : "#021848",
          cursor: assigning ? "not-allowed" : "pointer",
        }}
        onClick={handleAssign}
        disabled={assigning}
      >
        {assigning ? "Assigning..." : "Assign Trainer"}
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "'Segoe UI', sans-serif",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#021848",
  },
  info: {
    textAlign: "center",
    color: "#666",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginBottom: "20px",
  },
  card: {
    marginBottom: "12px",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#f9f9f9",
    transition: "all 0.3s ease",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
  },
  radio: {
    transform: "scale(1.2)",
    cursor: "pointer",
  },
  subtext: {
    fontSize: "14px",
    color: "#555",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#021848",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "0.3s",
  },
  message: {
    marginBottom: "15px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#333",
  },
};

export default AssignTrainer;
