import React, { useState } from "react";
import "./Notifications.css";

const Notifications = ({ userId }) => {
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
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <div className="notifications-container">
      <h2>Notifications</h2>
      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        <ul className="notifications-list">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`notification-item ${n.isRead ? "" : "unread"}`}
            >
              <div className="notification-details">
                <div className="notification-title">{n.title}</div>
                <div className="notification-message">{n.message}</div>
                <span className="notification-type">{n.type}</span>
              </div>
              {!n.isRead && (
                <div className="notification-actions">
                  <button onClick={() => handleMarkRead(n.id)}>
                    Mark as read
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;
