
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./FitnessHome.css";

const trainingOptions = [
  { name: "🏃 Running", description: "Boost stamina and burn calories.", path: "/running" },
  { name: "🏋️ Weight Training", description: "Build muscle and strength.", path: "/weight-training" },
  { name: "🧘 Yoga", description: "Improve flexibility and relax the mind.", path: "/yoga" },
  { name: "🚴 Cycling", description: "Enhance endurance and cardio health.", path: "/cycling" },
  { name: "🥊 Boxing", description: "Develop speed, agility, and stamina.", path: "/boxing" },
  { name: "🏊 Swimming", description: "Full-body workout that improves endurance and joint health.", path: "/swimming" },
  { name: "🏸 Badminton", description: "Enhances agility, reflexes, and overall cardio fitness.", path: "/badminton" },
  { name: "➕ Add Workout", description: "Log a new workout session.", path: "/workouts/add" },
  { name: "📋 Workout List", description: "View all your logged workouts.", path: "/workouts/list" }
];

const images = [
  "https://kyma.b-cdn.net/2021/07/oly20_atw400h_heat3_hlf_210731-1440x810.jpg",
  "https://d27fp5ulgfd7w2.cloudfront.net/wp-content/uploads/2024/04/10115331/IZEA-2640-Weightlifting-Athletes-1920x1080-1.jpg",
  "https://yogianand.in/wp-content/uploads/2022/11/The-Ultimate-Guide-To-Warrior-I-Pose-%E2%80%94-Virabhadrasana-I-1.jpg",
  "https://img.redbull.com/images/c_crop,x_1152,y_0,h_3456,w_4032/c_fill,w_900,h_750/q_auto:low,f_auto/redbullcom/2018/07/05/6b7f18cd-b73b-4a7b-8eb3-ce5cdf9edc14/badminton-collection",
  "https://deaflympics2025-games.jp/en/main-info/sports/images/img_06Cycling_large-960w.webp"
];

const FitnessHome = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Workout Reminder",
      message: "Don't forget your running session today at 7 AM!",
      type: "Reminder",
      isRead: false
    },
    {
      id: 2,
      title: "Trainer Message",
      message: "Trainer John has sent you a new message.",
      type: "Message",
      isRead: false
    },
    {
      id: 3,
      title: "Weekly Progress",
      message: "You completed 3 out of 5 workouts this week!",
      type: "Progress",
      isRead: true
    },
    {
      id: 4,
      title: "New Exercise Plan",
      message: "Your trainer added a new workout plan for you.",
      type: "Update",
      isRead: false
    }
  ]);

  const handleMarkRead = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const imgInterval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(imgInterval);
  }, []);

  const prevImage = () => setCurrentImage(prev => (prev - 1 + images.length) % images.length);
  const nextImage = () => setCurrentImage(prev => (prev + 1) % images.length);

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <div className="fitness-home-container">
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setSidebarOpen(false)}>×</button>
        <ul>
          <li onClick={() => navigate("/timer")}>⏱ Timer</li>
          <li onClick={() => navigate("/settings")}>⚙️ Settings</li>
          <li onClick={() => navigate("/feedback")}>💬 Feedback</li>
          <li onClick={() => navigate("/contact")}>📞 Contact</li>
        </ul>
      </div>

      <nav className="navbar">
        <button className="hamburger" onClick={() => setSidebarOpen(true)}>☰</button>
        <h1 className="logo">Fitness Tracker App 🤸🏻‍♀️📈</h1>
        <div className="nav-right">
          <span className="welcome">Welcome, {user?.username || "Athlete"}!</span>

          <div className="notifications-wrapper">
            <button className="notif-btn" onClick={() => setNotifOpen(!notifOpen)}>
              🔔 {unreadCount > 0 && <span className="notif-count">{unreadCount}</span>}
            </button>
            {notifOpen && (
              <div className="notif-dropdown">
                {notifications.length === 0 ? (
                  <p className="no-notifs">No notifications</p>
                ) : (
                  <ul>
                    {notifications.map(n => (
                      <li key={n.id} className={n.isRead ? "read" : "unread"}>
                        <div>
                          <strong>{n.title}</strong>: {n.message} ({n.type})
                        </div>
                        {!n.isRead && <button onClick={() => handleMarkRead(n.id)}>Mark as read</button>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button className="nav-btn" onClick={() => navigate("/profile")}>Profile 🧑</button>
          <button className="nav-btn logout" onClick={handleLogout}>Logout ⏏️</button>
        </div>
      </nav>

      <main className="fitness-home">
        <div className="home-left">
          <div className="image-container">
            <button className="nav-arrow prev" onClick={prevImage}>‹</button>
            <img src={images[currentImage]} alt="Fitness Training" className="fitness-image" />
            <button className="nav-arrow next" onClick={nextImage}>›</button>
          </div>
        </div>

        <div className="home-right">
          <header className="home-header">
            <h2>Select your training to start your fitness journey 🚀</h2>
          </header>

          <div className="training-grid">
            {trainingOptions.map((option, idx) => (
              <div key={idx} className="training-card">
                <h2>{option.name}</h2>
                <p>{option.description}</p>
                <button className="start-btn" onClick={() => navigate(option.path)}>Start ➡️</button>
              </div>
            ))}

            <div className="training-card assign-trainer">
              <h2>👨‍🏫 Assign a Trainer</h2>
              <p>Choose your personal trainer to guide your fitness journey.</p>
              <button className="start-btn" onClick={() => navigate("/assign-trainer")}>Assign Trainer ➕</button>
            </div>
          </div>
        </div>
      </main>

      <footer className="fitness-footer">
        <p>© 2025 Fitness Tracker App. All rights reserved.</p>
        <p>
          <span onClick={() => navigate("/privacy")}>Privacy Policy</span> | 
          <span onClick={() => navigate("/terms")}> Terms of Service</span>
        </p>
      </footer>
    </div>
  );
};

export default FitnessHome;
