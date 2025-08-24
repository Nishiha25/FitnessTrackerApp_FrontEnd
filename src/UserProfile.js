import React, { useEffect, useState } from "react";
import "./UserProfile.css";

const UserProfile = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({
    age: "",
    weight: "",
    height: "",
    gender: "",
    goal: "",
  });

  useEffect(() => {
    if (user?.userId) {
      fetch(`http://localhost:8081/api/user-profiles/${user.userId}`)
        .then((res) => {
          if (!res.ok) throw new Error("Profile not found");
          return res.json();
        })
        .then((data) => {
          setProfile(data);
          setForm(data); 
        })
        .catch(() => console.log("No profile yet, please create one."));
    }
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    const method = profile ? "PUT" : "POST";
    const url = profile
      ? `http://localhost:8081/api/user-profiles/${profile.id}`
      : "http://localhost:8081/api/user-profiles";

    const body = profile
      ? { ...form, userId: user.userId }
      : { ...form, userId: user.userId };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      const data = await res.json();
      setProfile(data);
      alert("✅ Profile saved successfully!");
    } else {
      alert("❌ Failed to save profile");
    }
  };

  return (
    <div className="profile-container">
      <h2>🧑 Your Fitness Profile</h2>
      <form className="profile-form" onSubmit={handleSave}>
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="weight"
          placeholder="Weight (kg)"
          value={form.weight}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="height"
          placeholder="Height (cm)"
          value={form.height}
          onChange={handleChange}
          required
        />
        <select name="gender" value={form.gender} onChange={handleChange} required>
          <option value="">-- Select Gender --</option>
          <option value="Male">♂ Male</option>
          <option value="Female">♀ Female</option>
          <option value="Other">⚧ Other</option>
        </select>
        <select name="goal" value={form.goal} onChange={handleChange} required>
          <option value="">-- Select Goal --</option>
          <option value="Weight Loss">🏃 Weight Loss</option>
          <option value="Muscle Gain">💪 Muscle Gain</option>
          <option value="Fitness">🏋️ Fitness</option>
        </select>

        <button type="submit" className="save-btn">
          {profile ? "Update Profile" : "Create Profile"}
        </button>
      </form>
    </div>
  );
};

export default UserProfile;
