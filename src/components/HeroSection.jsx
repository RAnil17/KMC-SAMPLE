import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section style={{ 
      position: 'relative', 
      height: '100vh', 
      minHeight: '700px', 
      display: 'flex', 
      alignItems: 'center', 
      overflow: 'hidden',
      padding: 0
    }}>
      {/* Cinematic Background */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: 'linear' }}
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%), url("/images/1.avif")',
          backgroundSize: 'cover', backgroundPosition: 'center',
          zIndex: 1
        }} 
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label" style={{ color: 'var(--color-champagne)', letterSpacing: '0.4em' }}>
              Mukesh Chanda Jewellers
            </span>
            
            <h1 style={{ 
              fontSize: 'clamp(3rem, 8vw, 6rem)', 
              color: 'var(--color-white)', 
              lineHeight: 1.1, 
              marginBottom: '2rem',
              fontWeight: 500
            }}>
              Timeless <em style={{ fontStyle: 'italic', color: 'var(--color-champagne)' }}>Legacy.</em><br />
              Infinite Brilliance.
            </h1>

            <p style={{ 
              color: 'rgba(255,255,255,0.85)', 
              fontSize: 'clamp(1rem, 1.5vw, 1.25rem)', 
              maxWidth: '600px', 
              marginBottom: '3.5rem', 
              lineHeight: 1.8 
            }}>
              Crafting heirloom jewellery since 1985. Witness the intersection of heritage Indian artistry and modern luxury.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary" 
                style={{ backgroundColor: 'var(--color-white)', color: 'var(--color-dark)' }}
              >
                Inquire Collection
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-outline" 
                style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'var(--color-white)' }}
              >
                Our Heritage
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hero Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', bottom: '3rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
          zIndex: 2, pointerEvents: 'none'
        }}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>Scroll</span>
        <div style={{ width: '1px', height: '60px', background: 'linear-gradient(transparent, rgba(255,255,255,0.6), transparent)' }} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
