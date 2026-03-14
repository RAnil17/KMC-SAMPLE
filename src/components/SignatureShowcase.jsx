import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ChevronRight } from 'lucide-react';
import QuickViewModal from './QuickViewModal';
import { Link } from 'react-router-dom';

const products = [
  { id: 1, name: 'Royal Heritage Necklace', purity: '18K Gold | VVS Diamonds',
    image: '/images/8.avif', tag: 'Legacy' },
  { id: 2, name: 'Kundan Meena Choker', purity: '22K Polki Gold',
    image: '/images/9.avif', tag: 'Masterpiece' },
  { id: 3, name: 'Solitaire Engagement Ring', purity: '18K White Gold | 1ct Diamond',
    image: '/images/10.avif' },
  { id: 4, name: 'Temple Gold Bangles', purity: '22K Solid Gold',
    image: '/images/1.avif' },
  { id: 5, name: 'Emerald Drop Earrings', purity: '22K Gold | Emeralds',
    image: '/images/3.avif' },
  { id: 6, name: 'Antique Golden Aad', purity: '22K Antique Gold',
    image: '/images/4.avif' }
];

const ProductCard = ({ product, onQuickView }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      style={{ backgroundColor: 'var(--color-white)', position: 'relative' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '4/5' }}>
        <motion.img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
          whileHover={{ scale: 1.05 }} 
          transition={{ duration: 1 }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        
        {product.tag && (
          <div style={{ 
            position: 'absolute', top: '1rem', left: '1rem', 
            backgroundColor: 'var(--color-royal-gold)', color: 'white', 
            padding: '0.4rem 1rem', fontSize: '0.6rem', fontWeight: 600, 
            letterSpacing: '0.15em', textTransform: 'uppercase' 
          }}>
            {product.tag}
          </div>
        )}

        <motion.div 
          initial={{ opacity: 0 }} 
          whileHover={{ opacity: 1 }}
          style={{ 
            position: 'absolute', inset: 0, background: 'rgba(28,25,23,0.3)', 
            backdropFilter: 'blur(4px)', display: 'flex', flexDirection: 'column', 
            alignItems: 'center', justifyContent: 'center', gap: '1rem' 
          }}
        >
          <button onClick={() => onQuickView(product)} className="btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.65rem' }}>
            Quick Showcase
          </button>
          <Link to={`/product/${product.id}`} style={{ color: 'white', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1.5px solid white' }}>
            View Details
          </Link>
        </motion.div>
      </div>

      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 500 }}>{product.name}</h3>
        <p style={{ color: 'var(--color-mid-gray)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{product.purity}</p>
      </div>
    </motion.div>
  );
};

const SignatureShowcase = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  return (
    <section style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--section-padding) 0' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Signature</span>
          <h2 className="section-title">Royal Masterpieces</h2>
          <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
          <p className="section-desc">Exceptional jewellery crafted for life's most meaningful milestones.</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
          gap: 'var(--grid-gap)' 
        }}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setSelectedProduct} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '5rem' }}>
          <button className="btn-outline">Explore Full Vault <ChevronRight size={16} /></button>
        </div>
      </div>

      <QuickViewModal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} product={selectedProduct} />
    </section>
  );
};

export default SignatureShowcase;
