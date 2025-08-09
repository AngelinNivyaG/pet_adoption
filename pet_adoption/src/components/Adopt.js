import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PetAdoptionForm from './PetAdoptionForm';

export default function Adopt() {
  const [pets, setPets] = useState([]);
const navigate=useNavigate();
  const handleClick=(petName)=>{
    navigate("/adopt-pet",{state:{petId:petName}});

  }
  useEffect(() => {
    axios.get('http://localhost:4000/DonatedPets')
      .then(res => setPets(res.data))
      .catch(err => console.error('Error fetching pets:', err));
  }, []);

  

  return (
    <div style={{ padding: '20px' }}>
      <h2>Pets Available for Adoption</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {pets.map(pet => (
          <div key={pet.id} style={{ border: '1px solid gray', padding: '10px', width: '200px' }}>
            <img src={pet.image} alt={pet.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
            <h4>{pet.name}</h4>
            <p>Type: {pet.type}</p>
            <p>Age: {pet.age}</p>
            <p>{pet.description}</p>
            <button onClick={()=>handleClick(pet.name)}>Adopt</button>
          </div>
        ))}
      </div>
    </div>
  );
}
