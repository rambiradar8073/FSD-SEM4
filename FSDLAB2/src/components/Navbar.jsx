import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: '0 40px',
      height: '52px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: scrolled ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <span style={{
        fontSize: '20px',
        fontWeight: '600',
        color: '#fff',
        letterSpacing: '-0.5px',
      }}>✦ MyApp</span>

      <div style={{ display: 'flex', gap: '32px' }}>
        {['/', '/about'].map((path, i) => (
          <Link
            key={path}
            to={path}
            style={{
              color: location.pathname === path ? '#fff' : 'rgba(255,255,255,0.6)',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'color 0.2s ease',
              borderBottom: location.pathname === path ? '1px solid #fff' : 'none',
              paddingBottom: '2px',
            }}
          >
            {i === 0 ? 'Home' : 'About'}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;