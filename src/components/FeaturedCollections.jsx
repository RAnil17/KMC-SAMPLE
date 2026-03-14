import React from 'react';
import { motion } from 'framer-motion';

const collections = [
  { id: 1, title: 'Bridal Collection', desc: 'Heirloom bridal sets', image: '/images/1.avif', span: 2 },
  { id: 2, title: 'Gold Jewellery', desc: '22K & 24K Pure Gold', image: '/images/3.avif', span: 1 },
  { id: 3, title: 'Diamond Jewellery', desc: 'Certified GIA Diamonds', image: '/images/4.avif', span: 1 },
  { id: 4, title: 'Temple Jewellery', desc: 'Antique temple art', image: '/images/5.avif', span: 1 },
  { id: 5, title: 'Modern Everyday', desc: 'Light & contemporary pieces', image: '/images/6.avif', span: 1 },
];

const FeaturedCollections = () => (
  <section style={{ backgroundColor: 'var(--color-bg)', padding: '7rem 0' }}>
    <div className="container">
      <div className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="section-label">Our Signature</span>
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Curated Collections</h2>
        <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
        <p style={{ color: 'var(--color-mid-gray)' }}>Masterfully crafted pieces designed to elevate every moment.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: '400px', gap: '2rem' }}>
        {collections.map((item, index) => (
          <motion.div key={item.id}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover="hover"
            style={{ position: 'relative', gridColumn: `span ${item.span}`, overflow: 'hidden', cursor: 'pointer', borderRadius: '4px' }}>
            <motion.div variants={{ hover: { scale: 1.06 } }} transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ width: '100%', height: '100%' }}>
              <img 
                src={item.image} 
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </motion.div>
            {/* Gradient overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }} />
            <div style={{ position: 'absolute', bottom: '2.5rem', left: '2.5rem', right: '2.5rem' }}>
              <p style={{ color: 'var(--color-champagne)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{item.desc}</p>
              <h3 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', marginBottom: '1.5rem', fontWeight: 500 }}>{item.title}</h3>
              <motion.span variants={{ hover: { x: 8, color: 'var(--color-champagne)' } }}
                style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.3s ease' }}>
                Explore Showcase →
              </motion.span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
    
    <style>{`
      @media (max-width: 1024px) {
        div[style*="grid-template-columns"] { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: 350px !important; }
      }
      @media (max-width: 768px) {
        div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
        div[style*="grid-column: span 2"] { grid-column: span 1 !important; }
      }
    `}</style>
  </section>
);

export default FeaturedCollections;
