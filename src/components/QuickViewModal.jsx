import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, Phone, Calendar, ArrowRight } from 'lucide-react';

const QuickViewModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          style={{
            backgroundColor: 'var(--color-white)',
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '90vh',
            borderRadius: '2px',
            overflow: 'hidden',
            display: 'flex',
            flexWrap: 'wrap',
            position: 'relative',
            boxShadow: '0 40px 100px rgba(0,0,0,0.1)',
            border: '1px solid var(--color-light-gray)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            style={{
              position: 'absolute', top: '24px', right: '24px',
              background: 'none', border: 'none', cursor: 'pointer', zIndex: 10
            }}
          >
            <X size={24} />
          </button>

          {/* Image Side */}
          <div style={{ flex: '1 1 500px', height: '600px', backgroundColor: 'var(--color-bg-alt)' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          {/* Details Side */}
          <div style={{ flex: '1 1 400px', padding: '60px 40px', display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: 'var(--color-royal-gold)', fontSize: '0.8rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px', display: 'block' }}>
              {product.purity}
            </span>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '24px', lineHeight: 1.1 }}>
              {product.name}
            </h2>
            
            <p style={{ color: 'var(--color-mid-gray)', lineHeight: 1.8, marginBottom: '40px', fontSize: '1.05rem' }}>
              A signature masterpiece from the Mukesh Chanda Heritage collection. This piece represents the pinnacle of traditional Indian artistry fused with contemporary luxury. Available for private viewing.
            </p>

            <div style={{ marginTop: 'auto' }}>
              <div style={{ marginBottom: '24px', borderTop: '1px solid var(--color-light-gray)', paddingTop: '24px' }}>
                <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px', color: 'var(--color-dark)' }}>
                  Inquire for details
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <button className="btn-primary" style={{ flex: 1, gap: '8px' }}>
                    <MessageSquare size={16} /> WhatsApp
                  </button>
                  <button className="btn-outline" style={{ flex: 1, gap: '8px' }}>
                    <Calendar size={16} /> Book Visit
                  </button>
                </div>
              </div>
              
              <Link to={`/product/${product.id}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-royal-gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                View Full Showcase <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuickViewModal;
