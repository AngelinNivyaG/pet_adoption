import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/donations').then(res => setDonations(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Donations</h2>
      <ul className="space-y-3">
        {donations.map(d => (
          <li key={d.id} className="border p-3 rounded">
            {d.name} donated ₹{d.amount} - {d.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
