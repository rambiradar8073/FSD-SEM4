 import { Container, Form, Button, Row, Col } from 'react-bootstrap';
import { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-5 bg-black text-white">
      <Container>
        <h2 className="text-center fw-bold mb-2">Get In Touch</h2>
        <p className="text-center text-secondary mb-5">
          Any ideas !!Let's talk.
        </p>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            {submitted ? (
              <div className="text-center py-5">
                <h3 className="text-success"> Message is Sent</h3>
                <p className="text-secondary">Will get back within 24 hr</p>
              </div>
            ) : (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Tell me about your project..."
                    required
                    className="bg-dark text-white border-secondary"
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary" type="submit" size="lg">
                    Send Message →
                  </Button>
                </div>
              </Form>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;
