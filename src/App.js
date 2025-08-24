// import React, { useState } from 'react';
// // import './App.css';
//  //import WorkoutList from './components/WorkoutList';
//  //import AddWorkoutForm from './components/AddWorkoutForm';

// function App() {
//   const [workoutKey, setWorkoutKey] = useState(0);
//   function handleWorkoutAdded() { setWorkoutKey(k => k + 1); }
//   return (
//     <div className="App" style={{ background: 'var(--bg-gray-50)', minHeight: '100vh', padding: '2rem 0' }}>
//       {/* <main style={{ maxWidth: 700, margin: '0 auto', padding: '1rem' }}>
//         <AddWorkoutForm onWorkoutAdded={handleWorkoutAdded} />
//         <div style={{ height: 32 }} />
//         <WorkoutList key={workoutKey} />
//       </main> */}
//     </div>
//   );
// }

//export default App;
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import FitnessLogin from "./FitnessLogin";
import FitnessRegister from "./FitnessRegister";
import FitnessHome from "./FitnessHome";
import AdminDashboard from "./AdminDashboard";
import UserProfile from "./UserProfile";
import TrainerHome from "./TrainerHome";
import AssignTrainer from "./AssignTrainer";
import Notifications from "./components/Notifications"; 

import Timer from "./Timer";
import SettingsPage from "./SettingsPage";
import Feedback from "./Feedback";
import Contact from "./Contact";

import RunningPage from "./RunningPage";
import WeightTrainingPage from "./WeightTrainingPage";
import YogaPage from "./YogaPage";
import CyclingPage from "./CyclingPage";
import BoxingPage from "./BoxingPage";
import SwimmingPage from "./SwimmingPage";
import BadmintonPage from "./BadmintonPage";

import AddWorkoutForm from "./components/AddWorkoutForm";
import WorkoutList from "./components/WorkoutList";

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (loggedInUser) => setUser(loggedInUser);
  const handleRegister = (registeredUser) => setUser(registeredUser);
  const handleLogout = () => setUser(null);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<FitnessLogin onLogin={handleLogin} />} />
        <Route path="/register" element={<FitnessRegister onRegister={handleRegister} />} />

        <Route
          path="/home"
          element={
            user && user.role === "MEMBER" ? (
              <FitnessHome user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/trainer"
          element={
            user && user.role === "TRAINER" ? (
              <TrainerHome user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/admin"
          element={
            user && user.role === "ADMIN" ? (
              <AdminDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/profile"
          element={user ? <UserProfile user={user} /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/assign-trainer"
          element={user && user.role === "MEMBER" ? <AssignTrainer user={user} /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/notifications"
          element={user ? <Notifications user={user} /> : <Navigate to="/login" replace />}
          />

        <Route path="/timer" element={user ? <Timer user={user} /> : <Navigate to="/login" replace />} />
        <Route path="/settings" element={user ? <SettingsPage user={user} /> : <Navigate to="/login" replace />} />
        <Route path="/feedback" element={user ? <Feedback user={user} /> : <Navigate to="/login" replace />} />
        <Route path="/contact" element={user ? <Contact user={user} /> : <Navigate to="/login" replace />} />

        <Route path="/running" element={<RunningPage />} />
        <Route path="/weight-training" element={<WeightTrainingPage />} />
        <Route path="/yoga" element={<YogaPage />} />
        <Route path="/cycling" element={<CyclingPage />} />
        <Route path="/boxing" element={<BoxingPage />} />
        <Route path="/swimming" element={<SwimmingPage />} />
        <Route path="/badminton" element={<BadmintonPage />} />

        <Route
          path="/workouts/add"
          element={user ? <AddWorkoutForm /> : <Navigate to="/login" replace />}
          />
        <Route
          path="/workouts/list"
          element={user ? <WorkoutList /> : <Navigate to="/login" replace />}
          />

        <Route path="*" element={<FitnessLogin onLogin={handleLogin} />} />
      </Routes>
    </Router>
  );
}

export default App;


