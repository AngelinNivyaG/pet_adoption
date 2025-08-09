import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageAdoptionRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/AdoptionRequests').then(res => setRequests(res.data));
  }, []);

  const handleStatusChange = (id, status) => {
    axios.patch(`http://localhost:4000/AdoptionRequests/${id}`, { status }).then(() => {
      setRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Adoption Requests</h2>
      <ul className="space-y-3">
        {requests.map(req => (
          <li key={req.id} className="border p-3 rounded">
            {req.fullName} wants to adopt pet ID {req.petId} - Status: {req.status || 'Pending'}
            <button className="ml-3 text-green-600" onClick={() => handleStatusChange(req.id, 'Accepted')}>Accept</button>
            <button className="ml-2 text-red-600" onClick={() => handleStatusChange(req.id, 'Rejected')}>Reject</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
