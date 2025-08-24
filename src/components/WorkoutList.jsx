import React, { useEffect, useState } from 'react';
import { fetchAllWorkouts } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import './WorkoutList.css';

const WorkoutList = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadWorkouts = async () => {
    try {
      const data = await fetchAllWorkouts();
      setWorkouts(data);
    } catch (err) {
      setError(err.message || 'Error fetching workouts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkouts();
  }, []);

  if (loading) return <div data-testid="workout-list-loader">Loading workouts...</div>;
  if (error) return <div data-testid="workout-list-error">{error}</div>;
  if (workouts.length === 0) return <div data-testid="workout-list-empty">No workouts found</div>;

  return (
    <div className="workout-list-container">
      <button
        className="back-home-btn"
        onClick={() => navigate('/home')}
      >
        ← Back to Home
      </button>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Duration</th>
            <th>Calories Burned</th>
            <th>Date</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {workouts.map((w) => (
            <tr key={w.id}>
              <td data-label="Type">{w.type}</td>
              <td data-label="Duration">{w.duration}</td>
              <td data-label="Calories Burned">{w.caloriesBurned}</td>
              <td data-label="Date">{new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
              <td data-label="Notes">{w.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WorkoutList;

