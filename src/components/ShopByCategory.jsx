import React from 'react';
import { motion } from 'framer-motion';
import { Gem, CircleDot, Crown, Sun, Star, ShieldCheck, Target, Camera } from 'lucide-react';

const categories = [
  { id: 1, name: 'Rings', icon: <CircleDot size={24} /> },
  { id: 2, name: 'Earrings', icon: <Gem size={24} /> },
  { id: 3, name: 'Necklaces', icon: <Crown size={24} /> },
  { id: 4, name: 'Bangles', icon: <Sun size={24} /> },
  { id: 5, name: 'Chains', icon: <Star size={24} /> },
  { id: 6, name: 'Mangalsutra', icon: <ShieldCheck size={24} /> },
  { id: 7, name: 'Pendants', icon: <Target size={24} /> },
  { id: 8, name: 'Bracelets', icon: <Camera size={24} /> },
];

const ShopByCategory = () => (
  <section style={{ backgroundColor: 'var(--color-cream)', padding: 'var(--section-padding) 0' }}>
    <div className="container">
      <div className="section-header">
        <span className="section-label">Discover</span>
        <h2 className="section-title">Shop By Category</h2>
        <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
        <p className="section-desc">Find the perfect expression of elegance from our diverse collections.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', 
        gap: '1rem' 
      }}>
        {categories.map((cat, index) => (
          <motion.div 
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -5, backgroundColor: 'var(--color-white)', boxShadow: 'var(--shadow-card)' }}
            style={{ 
              backgroundColor: 'transparent',
              border: '1px solid var(--color-light-gray)',
              borderRadius: '2px',
              padding: '2.5rem 1rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem',
              cursor: 'pointer', transition: 'all 0.4s ease',
              textAlign: 'center'
            }}
          >
            <div style={{ color: 'var(--color-royal-gold)' }}>{cat.icon}</div>
            <span style={{ 
              fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', 
              textTransform: 'uppercase', color: 'var(--color-dark)' 
            }}>
              {cat.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ShopByCategory;
