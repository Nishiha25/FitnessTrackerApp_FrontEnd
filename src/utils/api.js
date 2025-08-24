import axios from "axios";


const WORKOUT_API_URL = "http://localhost:8081/api/workouts";
const NOTIFICATION_API_URL = "http://localhost:8080/api/notifications";


export const fetchAllWorkouts = async () => {
  const response = await axios.get(WORKOUT_API_URL);
  return response.data;
};

export const createWorkout = async (workout) => {
  const response = await axios.post(WORKOUT_API_URL, workout);
  return response.data;
};

export const getNotifications = async (userId) => {
  const response = await axios.get(`${NOTIFICATION_API_URL}/user/${userId}`);
  return response.data;
};

export const createNotification = async (notification) => {
  const response = await axios.post(NOTIFICATION_API_URL, notification, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
};

export const markNotificationRead = async (id) => {
  const response = await axios.put(`${NOTIFICATION_API_URL}/${id}/read`);
  return response.data;
};

export const deleteNotification = async (id) => {
  await axios.delete(`${NOTIFICATION_API_URL}/${id}`);
};
