import React, { Component } from 'react';

class About extends Component {
  constructor(props) {
    super(props);
    this.state = { visible: false };
  }

  componentDidMount() {
    setTimeout(() => this.setState({ visible: true }), 100);
  }

  render() {
    const { visible } = this.state;

    const cards = [
      { icon: '⚡', title: 'Fast', desc: 'Built with Vite for lightning speed' },
      { icon: '🧩', title: 'Components', desc: 'Function & Class components' },
      { icon: '🔗', title: 'Routing', desc: 'React Router for navigation' },
    ];

    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 50% 30%, #1a0a2e 0%, #000 70%)',
        padding: '80px 20px',
        textAlign: 'center',
      }}>

        <h1 style={{
          fontSize: 'clamp(40px, 8vw, 80px)',
          fontWeight: '700',
          letterSpacing: '-2px',
          background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.5) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.1s',
          marginBottom: '16px',
        }}>
          About Us
        </h1>

        <p style={{
          fontSize: '18px',
          color: 'rgba(255,255,255,0.5)',
          maxWidth: '480px',
          lineHeight: 1.7,
          marginBottom: '64px',
          opacity: visible ? 1 : 0,
          transition: 'all 0.8s ease 0.3s',
        }}>
          This is a <strong style={{color:'rgba(255,255,255,0.8)'}}>Class Component</strong> — the original way to write React before hooks.
        </p>

        {/* Cards */}
        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '700px',
        }}>
          {cards.map((card, i) => (
            <div key={card.title} style={{
              width: '200px',
              padding: '32px 24px',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(40px)',
              transition: `all 0.8s ease ${0.3 + i * 0.15}s`,
            }}>
              <div style={{ fontSize: '36px', marginBottom: '16px' }}>{card.icon}</div>
              <h3 style={{ color: '#fff', marginBottom: '8px', fontSize: '16px' }}>{card.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', lineHeight: 1.5 }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default About;