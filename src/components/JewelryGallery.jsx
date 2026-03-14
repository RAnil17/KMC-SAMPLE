import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { id: 1, src: '/images/1.avif', title: 'The Royal Necklace', span: 'col-span-2 row-span-2' },
  { id: 2, src: '/images/3.avif', title: 'Eternal Solitaire', span: 'col-span-1 row-span-1' },
  { id: 3, src: '/images/4.avif', title: 'Bridal Polki', span: 'col-span-1 row-span-1' },
  { id: 4, src: '/images/5.avif', title: 'Pearl Elegance', span: 'col-span-1 row-span-2' },
  { id: 5, src: '/images/6.avif', title: 'Antique Temple', span: 'col-span-1 row-span-1' },
  { id: 6, src: '/images/7.avif', title: 'The Golden Aad', span: 'col-span-2 row-span-1' },
];

const JewelryGallery = () => {
  return (
    <section style={{ backgroundColor: 'var(--color-white)', padding: 'var(--section-padding) 0' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Editorial</span>
          <h2 className="section-title">Visual Treasures</h2>
          <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
          <p className="section-desc">A curated exhibit of our most exceptional creations, photographed with artistic precision.</p>
        </div>

        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridAutoRows: '300px',
          gap: '1rem',
        }}>
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={img.span}
              style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '2px',
                cursor: 'pointer'
              }}
            >
              <motion.img 
                src={img.src} 
                alt={img.title}
                loading="lazy"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.2 }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 40%)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                opacity: 0,
                transition: 'opacity 0.4s ease'
              }} 
              onMouseOver={e => e.currentTarget.style.opacity = 1}
              onMouseOut={e => e.currentTarget.style.opacity = 0}
              >
                <span style={{ color: 'var(--color-champagne)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>View Collection</span>
                <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: 500 }}>{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .col-span-2 { grid-column: span 2; }
        .row-span-2 { grid-row: span 2; }
        .col-span-1 { grid-column: span 1; }
        .row-span-1 { grid-row: span 1; }

        @media (max-width: 1024px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: 250px !important; }
        }
        @media (max-width: 640px) {
          .gallery-grid { display: flex !important; flex-direction: column !important; gap: 1rem !important; }
          .gallery-grid > div { aspect-ratio: 4/5 !important; }
        }
      `}</style>
    </section>
  );
};

export default JewelryGallery;
