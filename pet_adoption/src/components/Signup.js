import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:4000/users', formData)
      .then(() => {
        alert('Signup successful!');
        navigate('/login');
      })
      .catch(() => alert('Signup failed'));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input name="name" onChange={handleChange} required /><br />

        <label>Email:</label><br />
        <input type="email" name="email" onChange={handleChange} required /><br />

        <label>Password:</label><br />
        <input type="password" name="password" onChange={handleChange} required /><br /><br />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

