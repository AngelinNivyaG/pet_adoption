import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManagePets() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/DonatedPets').then(res => setPets(res.data));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:4000/DonatedPets/${id}`).then(() => {
      setPets(prev => prev.filter(p => p.id !== id));
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Pets</h2>
      <ul className="space-y-3">
        {pets.map(p => (
          <li key={p.id} className="border p-3 rounded">
            {p.name} - {p.type} - Age: {p.age}
            <button className="ml-4 text-red-600" onClick={() => handleDelete(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
