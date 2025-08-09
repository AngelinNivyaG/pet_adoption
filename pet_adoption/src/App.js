import './App.css';
import Home from './components/Home';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Adopt from './components/Adopt';
import Signup from './components/Signup';
import Contact from './components/Contact';
import Donate from './components/Donate';
import PetDonation from './components/PetDonation';
import PetAdoptionForm from './components/PetAdoptionForm';
import ThankYou from './components/ThankYou';
import AuthProvider from './components/Auth';

import AdminLogin from './components/Admin/AdminLogin';
import AdminDashboard from './components/Admin/AdminDashBoard';

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adopt" element={<Adopt />} />
          <Route path="/donate-fund" element={<Donate />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/PetDonation" element={<PetDonation />} />
          <Route path="/adopt-pet" element={<PetAdoptionForm />} />
          <Route path="/ThankYou" element={<ThankYou />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
