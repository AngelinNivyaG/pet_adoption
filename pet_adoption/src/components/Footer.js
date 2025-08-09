import React from 'react';
import './styles.css'; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>Paws of Hope</h3>
          <p>
            Giving every animal a second chance at life. Join us in rescuing, adopting, and loving pets.
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: Adoptofy@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Coimbatore, Tamil Nadu, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Paws of Hope. All rights reserved.</p>
      </div>
    </footer>
  );
}
