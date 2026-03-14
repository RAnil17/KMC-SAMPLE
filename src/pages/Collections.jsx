import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Collections = () => {
  const [activeFilters, setActiveFilters] = useState({ metal: [], type: [], collection: [] });
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filters = {
    metal: ['22K Gold', '18K White Gold', 'Rose Gold', 'Platinum'],
    type: ['Necklaces', 'Rings', 'Earrings', 'Bangles', 'Pendants'],
    collection: ['Bridal Heritage', 'Signature Legacy', 'Temple Art', 'Modern Minimal']
  };

  const products = [
    { id: 1, name: 'Royal Heritage Necklace', collection: 'Bridal Heritage', purity: '18K White Gold', image: '/images/1.avif' },
    { id: 2, name: 'Polki Gold Choker', collection: 'Signature Legacy', purity: '22K Gold', image: '/images/3.avif' },
    { id: 3, name: 'Solitaire Ring', collection: 'Modern Minimal', purity: '18K White Gold', image: '/images/4.avif' },
    { id: 4, name: 'Temple Bangles', collection: 'Temple Art', purity: '22K Gold', image: '/images/5.avif' },
    { id: 5, name: 'Emerald Drop Earrings', collection: 'Signature Legacy', purity: '22K Gold', image: '/images/6.avif' },
    { id: 6, name: 'Antique Aad', collection: 'Signature Legacy', purity: '22K Gold', image: '/images/7.avif' },
  ];

  const toggleFilter = (category, value) => {
    setActiveFilters(prev => {
      const current = prev[category];
      return { ...prev, [category]: current.includes(value) ? current.filter(i => i !== value) : [...current, value] };
    });
  };

  return (
    <div style={{ paddingTop: '80px', backgroundColor: 'var(--color-bg)', minHeight: '100vh' }}>
      
      {/* Header */}
      <div style={{ 
        height: '40vh', minHeight: '300px', 
        background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/images/2.jpg") center/cover',
        display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center'
      }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="section-label" style={{ color: 'var(--color-champagne)' }}>Editorial</span>
          <h1 style={{ fontSize: '4rem', color: 'white', marginBottom: '10px' }}>Our Gallery</h1>
          <p style={{ color: 'var(--color-champagne)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem' }}>
            A curated showcase of brilliance
          </p>
        </motion.div>
      </div>

      <div className="container" style={{ padding: '80px 0', display: 'flex', gap: '60px' }}>
        
        {/* Sidebar */}
        <div style={{ width: '280px', flexShrink: 0 }} className="desktop-only">
          <div style={{ position: 'sticky', top: '120px' }}>
            <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '40px', borderBottom: '1px solid var(--color-light-gray)', paddingBottom: '15px' }}>Gallery Filters</h3>
            
            {Object.entries(filters).map(([cat, options]) => (
              <div key={cat} style={{ marginBottom: '40px' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px', color: 'var(--color-mid-gray)' }}>{cat}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {options.map(opt => (
                    <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontSize: '0.95rem' }}>
                      <div style={{ 
                        width: '18px', height: '18px', border: '1.5px solid var(--color-light-gray)', 
                        backgroundColor: activeFilters[cat].includes(opt) ? 'var(--color-royal-gold)' : 'transparent',
                        borderColor: activeFilters[cat].includes(opt) ? 'var(--color-royal-gold)' : 'var(--color-light-gray)',
                        transition: '0.3s'
                      }} />
                      <input type="checkbox" hidden onChange={() => toggleFilter(cat, opt)} />
                      <span style={{ color: activeFilters[cat].includes(opt) ? 'var(--color-dark)' : 'var(--color-mid-gray)' }}>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase Grid */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2px', backgroundColor: 'var(--color-light-gray)', border: '1px solid var(--color-light-gray)' }}>
            {products.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.1 }}
                style={{ backgroundColor: 'var(--color-white)', position: 'relative', overflow: 'hidden' }}>
                <Link to={`/product/${p.id}`}>
                  <div style={{ aspectRatio: '1', overflow: 'hidden' }}>
                    <motion.img src={p.image} alt={p.name} whileHover={{ scale: 1.05 }} transition={{ duration: 0.8 }}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '24px', textAlign: 'center' }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-royal-gold)', display: 'block', marginBottom: '8px' }}>{p.collection}</span>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 500 }}>{p.name}</h3>
                    <span style={{ fontSize: '0.9rem', color: 'var(--color-mid-gray)', display: 'block', marginTop: '10px' }}>Explore Piece →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
