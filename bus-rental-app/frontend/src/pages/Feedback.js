import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const Feedback = () => {
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await axios.post('/api/feedback', data);
      setSuccess('Thank you for your feedback!');
      reset();
    } catch (err) {
      setError('Error submitting feedback. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <div className="feedback-page">
      <div className="feedback-container">
        <h2>Share Your Feedback</h2>
        <p>We value your opinion and would love to hear about your experience with our bus rental service.</p>
        
        {success && (
          <div className="success-message">
            {success}
          </div>
        )}
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="feedback-form">
          <div className="form-group">
            <label htmlFor="rating">Rating</label>
            <select
              id="rating"
              {...register('rating', { required: 'Please select a rating' })}
              className="form-select"
            >
              <option value="">Select Rating</option>
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Good</option>
              <option value="3">⭐⭐⭐ Average</option>
              <option value="2">⭐⭐ Poor</option>
              <option value="1">⭐ Very Poor</option>
            </select>
            {errors.rating && (
              <span className="error-text">{errors.rating.message}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="comment">Your Feedback</label>
            <textarea
              id="comment"
              {...register('comment', {
                required: 'Please provide your feedback',
                minLength: {
                  value: 10,
                  message: 'Feedback must be at least 10 characters'
                }
              })}
              placeholder="Tell us about your experience..."
              rows="5"
            />
            {errors.comment && (
              <span className="error-text">{errors.comment.message}</span>
            )}
          </div>

          <button type="submit" disabled={loading} className="submit-feedback-btn">
            {loading ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;
