import React from 'react';
import bgImage from './one.jpg';  
import img1 from './five.jpg';   
import img2 from './two.jpg';  
import './styles.css';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="main-home">

      <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
 
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.5,
          }}
        />

        <section
          id="home"
          className="home-section"
          style={{
            position: 'relative',
            zIndex: 2, 
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#000',  
            textShadow: '1px 1px 3px rgba(26, 25, 25, 0.7)',
            textAlign: 'center',
            padding: '0 20px',
          }}
        >
          <h1 style={{ fontSize: '50px' }}>Welcome to Paws of Hope</h1>
          <p>Your one-stop place for adopting, donating, and loving pets in need.</p>
          <a
            href="#about"
            className="scroll-btn"
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#ff914d',
              color: '#fff',
              borderRadius: '8px',
              textDecoration: 'none',
            }}
          >
            Learn More
          </a>
        </section>
      </div>

   
      <section
        id="about"
        className="about-split-section"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          padding: '60px 40px',
          backgroundColor: '#fefefe',
        }}
      >
  
        <div
          style={{
            flex: '1 1 300px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            paddingRight: '20px',
          }}
        >
          <img
            src={img1}
            alt="Rescue 1"
            style={{
              width: '100%',
              borderRadius: '12px',
              height: '250px',
              objectFit: 'cover',
            }}
          />
          <img
            src={img2}
            alt="Rescue 2"
            style={{
              width: '100%',
              borderRadius: '12px',
              height: '250px',
              objectFit: 'cover',
            }}
          />
        </div>

   
        <div
          style={{
            flex: '1 1 300px',
            paddingLeft: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <h2 style={{ fontSize: '30px' }}>About Us</h2><br></br>
          <p>
            At Paws of Hope, we believe every animal deserves a second chance. From rescuing abandoned pets
            to connecting them with caring families — we're here to make that happen.
          </p><br></br><br></br>
          <h3 style={{ fontSize: '30px' }}>Our Story</h3><br></br>
          <p>
            Started by a group of volunteers, we’ve rehomed over 2,000 pets through love and dedication.
          </p><br></br>
          <h3 style={{ fontSize: '30px' }}>Our Mission </h3><br></br>
          
            <p>Rescue and rehabilitate stray animals</p>
            <p>Encourage responsible pet ownership</p>
            <p>Make pet adoption easier & digital</p>
          
        </div>
      </section>
      <div>
        <Footer/>
      </div>
    </div>
  );
}
