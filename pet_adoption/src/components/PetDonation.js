import React, { useState } from 'react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

export default function PetDonation() {
    const navigate=useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    age: '',
    image: '',
    description: ''
  });

  const [donatedPets, setDonatedPets] = useState([]);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  navigate('/ThankYou')

  axios.post('http://localhost:4000/DonatedPets', formData)
    .then(() => {
      alert(' Pet donated successfully!');
      setFormData({ name: '', type: '', age: '', image: '', description: '' });
    })
    .catch((err) => {
      console.error('Error donating pet:', err);
      alert('Something went wrong while donating the pet.');
    });
};


  return (
    <div style={{ padding: '20px' }}>
      <h2>🐾 Donate a Pet</h2>
      <form onSubmit={handleSubmit}>
        <label>Pet Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required /><br />

        <label>Pet Type (e.g., Dog, Cat):</label>
        <input type="text" name="type" value={formData.type} onChange={handleChange} required /><br />

        <label>Age:</label>
        <input type="number" name="age" value={formData.age} onChange={handleChange} required min="0" /><br />

        <label>Image URL:</label>
        <input type="text" name="image" value={formData.image} onChange={handleChange} /><br />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange}></textarea><br />

        <button type="submit">Donate Pet ❤️</button>
      </form>

      <hr />
      <h3> Donated Pets</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
        {donatedPets.map((pet, index) => (
          <div key={index} style={{ border: '1px solid gray', padding: '10px', width: '200px' }}>
            <img src={pet.image} alt={pet.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h4>{pet.name} ({pet.type})</h4>
            <p>Age: {pet.age}</p>
            <p>{pet.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
