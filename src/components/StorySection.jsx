import React from 'react';
import { motion } from 'framer-motion';

const StorySection = () => (
  <section style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--section-padding) 0' }}>
    <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(4rem, 8vw, 10rem)', flexWrap: 'wrap' }}>
      
      {/* Editorial Image Mosaic */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }} 
        whileInView={{ opacity: 1, x: 0 }} 
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ flex: '1 1 500px', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'repeat(12, 1fr)', height: '600px', position: 'relative' }}
      >
        <div style={{ gridColumn: '1 / 8', gridRow: '1 / 9', zIndex: 2 }}>
          <img 
            src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=90" 
            alt="Heritage Craft" 
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', boxShadow: 'var(--shadow-card)' }} 
          />
        </div>
        <div style={{ gridColumn: '6 / 13', gridRow: '5 / 12', zIndex: 1 }}>
          <img 
            src="https://images.unsplash.com/photo-1573408301145-b98c50d757d5?auto=format&fit=crop&w=800&q=90" 
            alt="Legacy Piece" 
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '2px', opacity: 0.9 }} 
          />
        </div>
        <div style={{ gridColumn: '2 / 6', gridRow: '8 / 13', zIndex: 3, padding: '10px' }}>
          <div style={{ width: '100%', height: '100%', border: '2px solid var(--color-royal-gold)', borderRadius: '2px' }} />
        </div>
      </motion.div>

      {/* Narrative */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }} 
        whileInView={{ opacity: 1, x: 0 }} 
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ flex: '1 1 450px' }}
      >
        <span className="section-label">Legacy established 1985</span>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
          Crafting Heritage for Global Discerning Clientele.
        </h2>
        <div style={{ width: '60px', height: '1.5px', background: 'var(--color-royal-gold)', marginBottom: '2.5rem' }} />
        
        <p style={{ color: 'var(--color-mid-gray)', fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '2rem' }}>
          For over nearly four decades, Mukesh Chanda Jewellers has been a sanctuary for those who appreciate the finer things in life. Our artisans spend hundreds of hours on a single piece, ensuring that tradition is woven into every facet.
        </p>
        <p style={{ color: 'var(--color-mid-gray)', fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '3.5rem' }}>
          From the sourcing of the world’s most translucent diamonds to the meticulous setting of 22K pure gold, our legacy is one of uncompromising perfection.
        </p>
        
        <button className="btn-outline">Our Heritage Story</button>
      </motion.div>
    </div>
  </section>
);

export default StorySection;
