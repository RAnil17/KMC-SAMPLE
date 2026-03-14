import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const WeddingExperience = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section style={{ 
      position: 'relative', 
      height: '90vh', 
      minHeight: '600px', 
      display: 'flex', 
      alignItems: 'center',
      overflow: 'hidden',
      padding: 0
    }}>
      {/* Background with Parallax */}
      <motion.div 
        style={{
          position: 'absolute', top: '-10%', left: 0, width: '100%', height: '120%',
          backgroundImage: 'url("/images/7.avif")',
          backgroundSize: 'cover', backgroundPosition: 'center',
          y
        }} 
      />
      {/* Dark Gradient Overlay */}
      <div style={{ 
        position: 'absolute', inset: 0, 
        background: 'linear-gradient(90deg, rgba(28,25,23,0.95) 0%, rgba(28,25,23,0.6) 50%, transparent 100%)',
        zIndex: 1 
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '650px' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label" style={{ color: 'var(--color-champagne)' }}>Couture</span>
            <h2 style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', 
              color: 'var(--color-white)', 
              lineHeight: 1.1, 
              marginBottom: '2rem' 
            }}>
              Celebrate Your Most Precious Moments.
            </h2>
            <p style={{ 
              color: 'rgba(255,255,255,0.8)', 
              fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', 
              marginBottom: '3.5rem', 
              lineHeight: 1.8 
            }}>
              From engagement to pheras, Mukesh Chanda's bespoke bridal collection defines elegance and tradition. Handcrafted heirloom pieces designed for the modern royal.
            </p>
            <button className="btn-primary" style={{ backgroundColor: 'var(--color-white)', color: 'var(--color-dark)' }}>
              Explore Bridal Gallery
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WeddingExperience;
