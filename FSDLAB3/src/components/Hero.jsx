 import { Container, Badge, Button } from 'react-bootstrap';

function Hero() {
  return (
    <section id="hero" className="bg-dark text-white py-5 text-center">
      <Container className="py-5">
        <Badge bg="success" className="mb-3 px-3 py-2">
          Free for Work
        </Badge>
        <h1 className="display-3 fw-bold mb-3">
          Hello<span style={{ color: '#0d6efd' }}>Ram biradar</span>
        </h1>
        <p className="lead text-secondary mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Full-Stack Developer crafting responsive, performant web apps
          with React, Node.js, and modern tooling.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Button variant="primary" size="lg" href="#projects">
              Work
          </Button>
          <Button variant="outline-light" size="lg" href="#contact">
            Contact us : rambiradar225@gmail.com
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
