import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { id: 1, name: 'Ananya Sharma', location: 'Mumbai', text: 'The bridal set I commissioned from KMC Jewellers is a true masterpiece. The craftsmanship and attention to detail are unparalleled.', rating: 5 },
  { id: 2, name: 'Vikram Mehta', location: 'Delhi', text: 'Their collection of solitaire rings is extraordinary. The purity and brilliance of the stones exceeded my expectations.', rating: 5 },
  { id: 3, name: 'Priya Iyer', location: 'Bangalore', text: 'A legacy of trust. My family has been shopping with Mukesh Chanda for three generations, and their quality is consistent.', rating: 5 },
];

const CustomerReviews = () => (
  <section style={{ backgroundColor: 'var(--color-bg-alt)', padding: 'var(--section-padding) 0' }}>
    <div className="container">
      <div className="section-header">
        <span className="section-label">Patronage</span>
        <h2 className="section-title">Kind Words</h2>
        <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
        <p className="section-desc">The stories of joy and tradition shared by our discerning clients.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: 'var(--grid-gap)' 
      }}>
        {reviews.map((review, index) => (
          <motion.div 
            key={review.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            style={{ 
              backgroundColor: 'var(--color-white)', 
              padding: '3rem 2.5rem', 
              borderRadius: '2px',
              border: '1px solid var(--color-light-gray)',
              boxShadow: 'var(--shadow-soft)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
            }}
          >
            <Quote size={32} color="var(--color-light-gray)" style={{ marginBottom: '1.5rem' }} />
            <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', color: 'var(--color-royal-gold)' }}>
              {[...Array(review.rating)].map((_, i) => <Star key={i} size={14} fill="var(--color-royal-gold)" />)}
            </div>
            <p style={{ 
              color: 'var(--color-dark-gray)', 
              fontSize: '1rem', 
              lineHeight: 1.8, 
              fontStyle: 'italic',
              marginBottom: '2rem' 
            }}>
              "{review.text}"
            </p>
            <div style={{ marginTop: 'auto' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-dark)', marginBottom: '0.2rem' }}>{review.name}</h4>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-mid-gray)' }}>{review.location}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CustomerReviews;
