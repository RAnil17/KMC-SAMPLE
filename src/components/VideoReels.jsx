import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const reels = [
  {
    id: 1,
    title: 'The Bridal Edit',
    video: '', // Failing due to ORB
    poster: '/images/1.avif'
  },
  {
    id: 2,
    title: 'Diamond Masterpieces',
    video: '', // Failing due to ORB
    poster: '/images/3.avif'
  },
  {
    id: 3,
    title: 'Solitaire Brilliance',
    video: '', // Failing due to ORB
    poster: '/images/4.avif'
  },
  {
    id: 4,
    title: 'Heritage Temple Art',
    video: '', // Failing due to ORB
    poster: '/images/5.avif'
  }
];

const VideoReels = () => {
  return (
    <section style={{ backgroundColor: 'var(--color-bg)', padding: 'var(--section-padding) 0' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Cinema Showcase</span>
          <h2 className="section-title">Artistry in Motion</h2>
          <div style={{ width: '50px', height: '1.5px', background: 'var(--color-royal-gold)', margin: '0 auto 2rem' }} />
          <p className="section-desc">Witness the interplay of light and luxury through our curated cinematic reels.</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: 'var(--grid-gap)',
        }}>
          {reels.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
              style={{
                position: 'relative',
                aspectRatio: '9/16',
                borderRadius: '4px',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-card)',
                backgroundColor: 'var(--color-light-gray)'
              }}
            >
              {/* Using local images as cinematic stills since external videos are blocked by ORB */}
              <motion.img
                src={reel.poster}
                alt={reel.title}
                tileHover={{ scale: 1.1 }}
                transition={{ duration: 1.5 }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 30%, transparent 60%)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                pointerEvents: 'none'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ padding: '0.5rem', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.4)', color: 'white' }}>
                    <Play size={12} fill="white" />
                  </div>
                  <h3 style={{ color: 'white', fontSize: '1.25rem', fontWeight: 500 }}>{reel.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoReels;
