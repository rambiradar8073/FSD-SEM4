import React, { useEffect, useState } from 'react';

function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at 50% 50%, #1a1a2e 0%, #000 70%)',
      padding: '80px 20px',
      textAlign: 'center',
    }}>

      {/* Glowing orb */}
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(100,100,255,0.4), rgba(100,100,255,0.05))',
        boxShadow: '0 0 80px rgba(100,100,255,0.3)',
        marginBottom: '48px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.8)',
        transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '72px',
      }}>🏠</div>

      <h1 style={{
        fontSize: 'clamp(40px, 8vw, 80px)',
        fontWeight: '700',
        letterSpacing: '-2px',
        lineHeight: 1.1,
        background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.5) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.8s ease 0.2s',
        marginBottom: '24px',
      }}>
        Welcome Home
      </h1>

      <p style={{
        fontSize: '18px',
        color: 'rgba(255,255,255,0.5)',
        maxWidth: '480px',
        lineHeight: 1.7,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s ease 0.4s',
        marginBottom: '40px',
      }}>
        This is a <strong style={{color:'rgba(255,255,255,0.8)'}}>Function Component</strong> built with React. Clean, modern, and fast.
      </p>

      <div style={{
        display: 'flex',
        gap: '12px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.8s ease 0.6s',
      }}>
        {['React', 'Vite', 'Router'].map(tag => (
          <span key={tag} style={{
            padding: '8px 20px',
            borderRadius: '100px',
            border: '1px solid rgba(255,255,255,0.15)',
            fontSize: '13px',
            color: 'rgba(255,255,255,0.6)',
            background: 'rgba(255,255,255,0.05)',
          }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default Home;