import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      backgroundColor: 'var(--color-dark-gray)', 
      padding: '80px 0 30px',
      borderTop: '1px solid rgba(212, 175, 55, 0.2)'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '40px',
        marginBottom: '60px'
      }}>
        <div>
          <h2 style={{ 
            fontFamily: 'var(--font-heading)', 
            fontSize: '1.8rem', 
            color: 'var(--color-royal-gold)',
            marginBottom: '20px'
          }}>KMC Jewellers</h2>
          <p style={{ color: '#A0A0A0', lineHeight: 1.6, marginBottom: '20px' }}>
            At Mukesh Chanda Jewellers, every piece is crafted with passion, heritage, and precision. We blend traditional Indian artistry with modern luxury to create jewellery that lasts generations.
          </p>
        </div>

        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', letterSpacing: '1px' }}>Collections</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: '#A0A0A0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Bridal Collection</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Gold Jewellery</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Diamond Jewellery</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Temple Jewellery</a></li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', letterSpacing: '1px' }}>Support</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: '#A0A0A0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Contact Us</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Shipping & Returns</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Privacy Policy</a></li>
            <li><a href="#" style={{ transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--color-royal-gold)'} onMouseOut={e=>e.target.style.color='#A0A0A0'}>Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', letterSpacing: '1px' }}>Contact Info</h3>
          <ul style={{ listStyle: 'none', padding: 0, color: '#A0A0A0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li>123 Luxury Avenue, New Delhi, India</li>
            <li>info@kmcjewellers.com</li>
            <li>+91 98765 43210</li>
          </ul>
        </div>
      </div>
      
      <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '30px', color: '#666', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Mukesh Chanda Jewellers. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
