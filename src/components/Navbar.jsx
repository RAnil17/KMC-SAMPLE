import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Heart, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Bridal', path: '/collections' },
    { name: 'Gold', path: '/collections' },
    { name: 'Diamond', path: '/collections' },
    { name: 'Heritage', path: '/about' }
  ];

  return (
    <>
      <header 
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          padding: isScrolled ? '1rem 0' : '2rem 0',
          borderBottom: isScrolled ? '1px solid var(--color-light-gray)' : '1px solid transparent',
          boxShadow: isScrolled ? 'var(--shadow-soft)' : 'none'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Mobile Menu Button - Left on mobile */}
          <button 
            className="mobile-only"
            onClick={() => setIsMobileMenuOpen(true)}
            style={{ 
              background: 'none', border: 'none', cursor: 'pointer',
              color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)' 
            }}
          >
            <Menu size={26} />
          </button>

          {/* Desktop Left Nav */}
          <nav className="desktop-only" style={{ display: 'flex', gap: '2.5rem', flex: 1 }}>
            {navLinks.slice(0, 2).map(link => (
              <Link 
                key={link.name} 
                to={link.path}
                style={{ 
                  fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', 
                  fontWeight: 600, color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)',
                  transition: 'color 0.3s ease'
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo - Centered */}
          <Link to="/" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div 
              style={{ 
                fontFamily: 'var(--font-heading)', fontSize: '2.2rem', fontWeight: 600, 
                letterSpacing: '0.2em', lineHeight: 1,
                color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)'
              }}
            >
              KMC
            </motion.div>
            <div 
              style={{ 
                fontSize: '0.55rem', letterSpacing: '0.4em', textTransform: 'uppercase', fontWeight: 500,
                color: isScrolled ? 'var(--color-royal-gold)' : 'var(--color-champagne)',
                marginTop: '0.2rem'
              }}
            >
              Jewellers
            </div>
          </Link>

          {/* Desktop Right Nav & Action */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem', flex: 1, justifyContent: 'flex-end' }}>
            <nav className="desktop-only" style={{ display: 'flex', gap: '2.5rem' }}>
              {navLinks.slice(2).map(link => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  style={{ 
                    fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', 
                    fontWeight: 600, color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)',
                    transition: 'color 0.3s ease'
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)' }}>
                <Search size={22} />
              </button>
              <button 
                className="btn-gold desktop-only" 
                style={{ padding: '0.75rem 1.5rem', fontSize: '0.65rem' }}
              >
                Book Appointment
              </button>
              <button className="mobile-only" style={{ background: 'none', border: 'none', padding: 0, color: isScrolled ? 'var(--color-dark)' : 'var(--color-white)' }}>
                <Heart size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              style={{
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                backgroundColor: 'var(--color-white)', zIndex: 2000,
                padding: '2.5rem', display: 'flex', flexDirection: 'column'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.1em' }}>KMC</div>
                <button onClick={() => setIsMobileMenuOpen(false)} style={{ background: 'none', border: 'none' }}>
                  <X size={32} />
                </button>
              </div>
              
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {['Bridal', 'Gold', 'Diamond', 'Heritage', 'About Us', 'Contact'].map(item => (
                  <Link key={item} to="/collections" style={{ fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500 }}>
                    {item}
                  </Link>
                ))}
              </nav>

              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button className="btn-primary" style={{ width: '100%' }}>Book Appointment</button>
                <div style={{ textAlign: 'center', color: 'var(--color-mid-gray)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                  EST. 1985 • TRADITION OF PURITY
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1999 }}
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
