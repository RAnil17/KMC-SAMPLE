import React from 'react';
import { motion } from 'framer-motion';

const NewsletterSection = () => (
  <section style={{ 
    backgroundColor: 'var(--color-dark)', 
    color: 'var(--color-white)',
    padding: 'var(--section-padding) 0',
    overflow: 'hidden',
    position: 'relative'
  }}>
    {/* Subtle Pattern Overlay */}
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(184, 146, 42, 0.05) 0%, transparent 70%)',
      pointerEvents: 'none'
    }} />

    <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ display: 'block', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-champagne)', marginBottom: '1.5rem' }}
        >
          Exclusive Access
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-white)', marginBottom: '1.5rem' }}
        >
          Join Our Inner Circle
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)', marginBottom: '3.5rem', lineHeight: 1.8 }}
        >
          Be the first to receive notifications of bespoke collections and private vault auctions.
        </motion.p>
        
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}
          onSubmit={(e) => e.preventDefault()}
        >
          <input 
            type="email" 
            placeholder="Enter your email address"
            style={{ 
              flex: '1 1 300px',
              maxWidth: '450px',
              padding: '1.25rem 2rem',
              backgroundColor: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '2px',
              color: 'var(--color-white)',
              fontSize: '0.9rem',
              outline: 'none',
              fontFamily: 'var(--font-body)',
              transition: 'border-color 0.3s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--color-royal-gold)'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
          <button 
            className="btn-gold"
            style={{ padding: '1.25rem 3rem', width: '100%', maxWidth: '200px' }}
          >
            Subscribe
          </button>
        </motion.form>
        <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
          * We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  </section>
);

export default NewsletterSection;
