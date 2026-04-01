import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .project-card {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .project-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 32px rgba(13, 110, 253, 0.3) !important;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ backgroundColor: '#0d0d0d', minHeight: '100vh' }}>
      <Navigation />
      <Hero />
      <Projects />
      <Contact />
      <footer className="text-center py-4 text-secondary bg-dark border-top border-secondary">
        <small>© 2024 Alex Chen — Built with React + React Bootstrap + Vite</small>
      </footer>
    </div>
  );
}

export default App;