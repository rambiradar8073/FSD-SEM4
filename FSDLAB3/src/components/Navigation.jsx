 import { Navbar, Nav, Container } from 'react-bootstrap';

function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" sticky="top" style={{ borderBottom: '2px solid #0d6efd' }}>
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4">
          MyPortfolio
        </Navbar.Brand>
        <Nav className="d-flex flex-row gap-3 ms-auto">
          <Nav.Link href="#hero">Home</Nav.Link>
          <Nav.Link href="#projects">Projects</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navigation;