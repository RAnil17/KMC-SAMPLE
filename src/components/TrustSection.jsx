import React from 'react';
import { ShieldCheck, Gem, CreditCard, Truck, RefreshCw, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: <ShieldCheck size={28} />, title: 'BIS Hallmarked Gold', desc: '100% Purity Certified' },
  { icon: <Gem size={28} />, title: 'Ethical Diamonds', desc: 'Conflict-Free & Certified' },
  { icon: <CreditCard size={28} />, title: 'Full Insurance', desc: 'Secure Nationwide Transit' },
  { icon: <Users size={28} />, title: 'Personal Concierge', desc: 'Bespoke Virtual Viewings' },
];

const TrustSection = () => (
  <section style={{ backgroundColor: 'var(--color-white)', padding: 'var(--section-padding) 0', borderTop: '1px solid var(--color-light-gray)' }}>
    <div className="container">
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '4rem',
        textAlign: 'center'
      }}>
        {features.map((f, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <div style={{ color: 'var(--color-royal-gold)', marginBottom: '1.5rem' }}>
              {f.icon}
            </div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem', color: 'var(--color-dark)' }}>{f.title}</h4>
            <p style={{ color: 'var(--color-mid-gray)', fontSize: '0.85rem', lineHeight: 1.5 }}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
