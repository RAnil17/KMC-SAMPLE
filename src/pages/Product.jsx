import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Calendar, ShieldCheck, Award, RotateCcw, ArrowLeft, ChevronRight, Play } from 'lucide-react';

const Product = () => {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  const product = {
    name: 'Royal Heritage Diamond Necklace',
    sku: 'KMC-DH-7231',
    purity: '18K White Gold',
    stones: 'EF-VVS Diamonds (3.42ct)',
    craftsmanship: 'Handcrafted over 120 hours',
    description: 'A signature masterpiece from the Mukesh Chanda Heritage collection. This piece represents the pinnacle of traditional Indian artistry fused with contemporary luxury. Each diamond is hand-selected and precisely set to maximize brilliance.',
    details: [
      'Metal: 18K White Gold (750 Hallmark)',
      'Diamond Clarity: VVS1-VVS2',
      'Diamond Color: E-F',
      'Certified by: GIA & SGL',
      'Collection: Heritage Legacy'
    ],
    images: [
      '/images/1.avif',
      '/images/8.avif',
      '/images/9.avif',
      '/images/10.avif'
    ]
  };

  return (
    <div style={{ paddingTop: '100px', backgroundColor: 'var(--color-bg)', minHeight: '100vh' }}>
      
      <div className="container" style={{ padding: '20px 0', borderBottom: '1px solid var(--color-light-gray)', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', color: 'var(--color-mid-gray)', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><ArrowLeft size={14} /> Back to Showcase</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--color-dark)' }}>{product.name}</span>
        </div>
      </div>

      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', paddingBottom: '80px' }}>
        
        {/* Large Visual Gallery */}
        <div style={{ flex: '1 1 500px' }}>
          <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--color-white)', border: '1px solid var(--color-light-gray)' }}>
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                src={product.images[activeImage]} 
                alt={product.name} 
                style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
              />
            </AnimatePresence>
            
            <div style={{ position: 'absolute', bottom: '24px', right: '24px', 
              backgroundColor: 'rgba(255,255,255,0.8)', padding: '12px 20px', borderRadius: '40px',
              display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem', fontWeight: 600 }}>
              <RotateCcw size={16} /> 360° View
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            {product.images.map((img, idx) => (
              <div 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                style={{ 
                  flex: 1, aspectRatio: '1', cursor: 'pointer', border: activeImage === idx ? '1.5px solid var(--color-royal-gold)' : '1px solid var(--color-light-gray)',
                  opacity: activeImage === idx ? 1 : 0.6, transition: '0.3s'
                }}
              >
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Narrative & Inquiries */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}>
          <span className="section-label">Masterpiece SKU: {product.sku}</span>
          <h1 style={{ fontSize: '3rem', marginBottom: '24px', lineHeight: 1.1 }}>{product.name}</h1>
          <div className="gold-divider" style={{ margin: '0 0 30px 0' }} />
          
          <p style={{ fontSize: '1.2rem', color: 'var(--color-mid-gray)', lineHeight: 1.8, marginBottom: '40px' }}>
            {product.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
            <div style={{ display: 'flex', gap: '15px' }}>
              <ShieldCheck size={28} color="var(--color-royal-gold)" />
              <div>
                <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase' }}>Purity</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-mid-gray)' }}>{product.purity}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '15px' }}>
              <Award size={28} color="var(--color-royal-gold)" />
              <div>
                <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase' }}>Authenticity</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-mid-gray)' }}>GIA & SGL Certified</p>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--color-bg-alt)', padding: '40px', border: '1px solid var(--color-light-gray)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Interested in this piece?</h3>
            <p style={{ color: 'var(--color-mid-gray)', marginBottom: '30px' }}>Our specialists are available for private consultations and bespoke alterations.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button className="btn-primary" style={{ width: '100%', gap: '10px' }}>
                <MessageSquare size={18} /> Inquire via WhatsApp
              </button>
              <button className="btn-outline" style={{ width: '100%', gap: '10px' }}>
                <Calendar size={18} /> Book Private Viewing
              </button>
            </div>
          </div>

          <div style={{ marginTop: '40px' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '16px' }}>Technical Specs</h4>
            <ul style={{ color: 'var(--color-mid-gray)', lineHeight: 2, paddingLeft: '20px' }}>
              {product.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Product;
