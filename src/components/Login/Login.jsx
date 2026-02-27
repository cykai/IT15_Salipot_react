import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // --- HARDCODED CREDENTIALS CHECK ---
    const VALID_EMAIL = "admin@test.com";
    const VALID_PASSWORD = "password123";

    if (formData.email === VALID_EMAIL && formData.password === VALID_PASSWORD) {
      setError(''); // Clear any old errors
      console.log("Login Successful!");
      navigate('/dashboard'); // Move to Dashboard
    } else {
      setError('Invalid email or password. Hint: admin@test.com / password123');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Sign In</h2>
        {error && <p style={{ color: '#D0021B', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="admin@test.com"
              value={formData.email} 
              onChange={handleChange} 
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="password123"
              value={formData.password} 
              onChange={handleChange} 
              required
            />
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;