import React, { useContext } from 'react'
import logo from'./adopyofy.png'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import { AuthContext } from './Auth';
import './styles.css';
import { scrollToAbout } from './ScrollToSection';

export default function Navbar() {
  const { users } = useContext(AuthContext);
   const navigate = useNavigate();  
  const location = useLocation(); 
  const handleAboutClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      scrollToAbout(); 
    } else {
      navigate('/');
      
      setTimeout(() => {
        scrollToAbout();
      }, 100); 
    }
  };
  return (
    <header className="hd">
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/">Home </Link>
          <Link to="#about" onClick={handleAboutClick}>About Us </Link>
          <Link to="/adopt">Adopt </Link>
          <Link to="/PetDonation">Donate a Pet</Link>
          <Link to="/donate-fund">Donate-fund </Link>
          <Link to="/contact">ContactUs</Link>
          <Link to="/login">Login </Link>
          <Link to="/admin/login">Admin Login</Link>

        </div>
      </nav>
    </header>
  );
}

