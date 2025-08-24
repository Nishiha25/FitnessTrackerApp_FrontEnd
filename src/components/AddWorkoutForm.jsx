import React, { useState } from 'react';
import { createWorkout } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import './AddWorkoutForm.css';

const AddWorkoutForm = ({ onWorkoutAdded }) => {
  const [formData, setFormData] = useState({
    type: '',
    duration: '',
    caloriesBurned: '',
    date: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!formData.type.trim()) errs.type = 'Type must not be empty';
    if (!formData.duration || parseInt(formData.duration) <= 0)
      errs.duration = 'Duration must be greater than 0';
    if (!formData.caloriesBurned || parseInt(formData.caloriesBurned) < 0)
      errs.caloriesBurned = 'Calories burned must be >= 0';
    if (!formData.date) errs.date = 'Date must not be null';
    else if (new Date(formData.date) > new Date())
      errs.date = 'Date must not be a future date';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    try {
      await createWorkout(formData);
      setSuccessMessage('Workout added successfully!');
      setFormData({ type: '', duration: '', caloriesBurned: '', date: '', notes: '' });
      if (onWorkoutAdded) onWorkoutAdded();
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setErrors({ form: err.message || 'Error creating workout' });
    }
  };

  return (
    <div className="add-workout-container">
      <button
        className="back-home-btn"
        onClick={() => navigate('/home')}
      >
        ← Back to Home
      </button>

      <h2 className="form-header">➕ Add a New Workout</h2>

      {errors.form && <div className="form-error" data-testid="form-error">{errors.form}</div>}
      {successMessage && <div className="form-success">{successMessage}</div>}

      <form className="workout-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type</label>
          <input
            className={errors.type ? 'input-error' : ''}
            data-testid="type-input"
            name="type"
            value={formData.type}
            onChange={handleChange}
            placeholder="e.g., Running"
          />
          {errors.type && <span className="error-text">{errors.type}</span>}
        </div>

        <div className="form-group">
          <label>Duration (min)</label>
          <input
            className={errors.duration ? 'input-error' : ''}
            data-testid="duration-input"
            name="duration"
            type="number"
            value={formData.duration}
            onChange={handleChange}
            placeholder="e.g., 45"
          />
          {errors.duration && <span className="error-text">{errors.duration}</span>}
        </div>

        <div className="form-group">
          <label>Calories Burned</label>
          <input
            className={errors.caloriesBurned ? 'input-error' : ''}
            data-testid="caloriesBurned-input"
            name="caloriesBurned"
            type="number"
            value={formData.caloriesBurned}
            onChange={handleChange}
            placeholder="e.g., 300"
          />
          {errors.caloriesBurned && <span className="error-text">{errors.caloriesBurned}</span>}
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            className={errors.date ? 'input-error' : ''}
            data-testid="date-input"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error-text">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label>Notes</label>
          <input
            data-testid="notes-input"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Optional notes..."
          />
        </div>

        <button className="submit-btn" type="submit" data-testid="add-button">Add Workout</button>
      </form>
    </div>
  );
};

export default AddWorkoutForm;

