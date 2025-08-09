import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [pets, setPets] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/users').then(res => setUsers(res.data));
    axios.get('http://localhost:4000/DonatedPets').then(res => setPets(res.data));
    axios.get('http://localhost:4000/AdoptionRequests').then(res => setRequests(res.data));
  }, []);

  const handleRequestStatus = (id, status) => {
    axios.patch(`http://localhost:4000/AdoptionRequests/${id}`, { status }).then(() => {
      setRequests(prev =>
        prev.map(req => (req.id === id ? { ...req, status } : req))
      );
    });
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Admin Dashboard</h1>

      <h2>Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email}) - {u.role}</li>
        ))}
      </ul>

      <h2>Donated Pets</h2>
      <ul>
        {pets.map(p => (
          <li key={p.id}>{p.name} - {p.type} - Age: {p.age}</li>
        ))}
      </ul>

      <h2>Adoption Requests</h2>
      <ul>
        {requests.map(req => (
          <li key={req.id}>
            {req.fullName} wants to adopt pet ID {req.petId} - Status: {req.status || 'Pending'} &nbsp;
            <button onClick={() => handleRequestStatus(req.id, 'Accepted')}> Accept</button>
            <button onClick={() => handleRequestStatus(req.id, 'Rejected')}> Reject</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
