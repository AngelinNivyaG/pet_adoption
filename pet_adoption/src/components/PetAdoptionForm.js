import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

export default function PetAdoptionForm() {

  const location=useLocation();
  const selectedPetId=location.state?.petId||'';
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    petId: '',
    experience: '',
    hasOtherPets: '',
    reason: '',
    agreeToTerms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setFormData({ ...formData, [name]: newValue });
  };

  useEffect(()=>
    {
      if(selectedPetId){
        setFormData(prev=>({...prev,petId:selectedPetId}))
      }
    },[selectedPetId])

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.agreeToTerms) {
      alert('Please agree to the terms and conditions.');
      return;
    }


    axios.post('http://localhost:4000/AdoptionRequests', formData)
      .then(() => {
        alert('Adoption request submitted successfully!');
        setFormData({
          fullName: '',
          email: '',
          mobile: '',
          address: '',
          city: '',
          petId: selectedPetId||'',
          experience: '',
          hasOtherPets: '',
          reason: '',
          agreeToTerms: false
        });
      })
      .catch((err) => {
        console.error('Error submitting adoption request:', err);
        alert('Something went wrong while submitting the form.');
      });
  };

  return (
    <div>
      <h2>🐾 Pet Adoption Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name:</label>
        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required /><br />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br />

        <label>Mobile Number:</label>
        <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} pattern="[0-9]{10}" required /><br />

        <label>Address:</label>
        <input type="text" name="address" value={formData.address} onChange={handleChange} required /><br />

        <label>City:</label>
        <input type="text" name="city" value={formData.city} onChange={handleChange} required /><br />

        <label>Pet ID or Name:</label>
        <input type="text" name="petId" value={formData.petId} onChange={handleChange} required /><br />

        <label>Pet Experience:</label>
        <select name="experience" value={formData.experience} onChange={handleChange} required>
          <option value="">--Select--</option>
          <option value="First-time">First-time Owner</option>
          <option value="Experienced">Experienced Owner</option>
        </select><br />

        <label>Do you have other pets?
        <div>
          <label><input type="radio" name="hasOtherPets" value="Yes" checked={formData.hasOtherPets === 'Yes'} onChange={handleChange} required /> Yes</label>
          <label><input type="radio" name="hasOtherPets" value="No" checked={formData.hasOtherPets === 'No'} onChange={handleChange} /> No</label>
        </div>
        </label>
        <label>Why do you want to adopt?</label>
        <textarea name="reason" value={formData.reason} onChange={handleChange} rows="3" required></textarea><br />

        <label >
          <input type="checkbox" name="agreeToTerms" checked={formData.agreeToTerms} onChange={handleChange} />
          I agree to the terms and conditions </label> 
        <button type="submit">Submit Adoption Request </button>
      </form>
    </div>
  );
}
