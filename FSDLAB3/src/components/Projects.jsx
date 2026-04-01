 import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

const projectList = [
  {
    title: ' Analytics',
    description: 'Real-time BI dashboard processing 2M+ events/day with sub-second query performance.',
    tech: ['React', 'Node.js', 'AWS'],
    img: 'https://imgs.search.brave.com/RcZ0a5ql7bRXvYFUN79un8lYKbB_JRVhy4d03Rsh_Yw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTk1/Njc5Njc1NC92ZWN0/b3IvYW5hbHlzaXMt/cmVwb3J0LXJlc2Vh/cmNoLXJlc3VsdC1j/aGFydC1hbmQtZGlh/Z3JhbS1kYXNoYm9h/cmQtZmluYW5jaWFs/LWdyYXBoLXN0YXRp/c3RpY3MuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWMzT0Q3/Y1EwRFg1eGZqNnFs/NFU5OEQxOTVlVXhq/bGZBR01LYkRiLXB3/bm89',
  },
  {
    title: 'The Shop',
    description: 'Full-stack e-commerce platform with AI-driven product recommendations.',
    tech: ['Next.js', 'Stripe', 'PostgreSQL'],
    img: 'https://imgs.search.brave.com/Qrx_5GhzAcQkOZxAMlXmN_fsWbzXNXWcVyVniDaAAms/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTkz/NTYwNzAwL3Bob3Rv/L3Nob3AtYW5kLWFp/LWUtY29tbWVyY2Ut/Y29uY2VwdC5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9UlJD/U1YtRy1ZUjRpVkc5/S2ZSYzBsQ19zVGFL/R0ZWWW1qbmtJYUV3/OUtRdz0',
  },
  {
    title: 'Verdantian Habits',
    description: 'Cross-platform habit tracking app with streak analysis and data visualizations.',
    tech: ['React Native', 'Expo', 'SQLite'],
    img: 'https://imgs.search.brave.com/jKHG-3e3aej2k0luKEu4KJBU6VMzArgIskdOhwoiEZg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDQv/NjE3LzQ1Mi9zbWFs/bC9oZWFsdGh5LWxp/ZmVzdHlsZS1oYWJp/dHMtZnJlZS12ZWN0/b3IuanBn',
  },
  {
    title: 'Prism  Kit',
    description: '80+ accessible, themeable React components used by 200+ developers.',
    tech: ['React', 'TypeScript', 'Storybook'],
    img: 'https://picsum.photos/seed/proj4/400/200',
  },
  {
    title: 'Aurelius CLI',
    description: 'CLI scaffolding tool that generates production-ready project boilerplates.',
    tech: ['Node.js', 'Commander.js'],
    img: 'https://picsum.photos/seed/proj5/400/200',
  },
  {
    title: 'Scribe AI',
    description: 'Intelligent document editor with contextual AI suggestions and collaboration.',
    tech: ['React', 'OpenAI', 'Supabase'],
    img: 'https://picsum.photos/seed/proj6/400/200',
  },
];

function Projects() {
  return (
    <section id="projects" className="py-5 bg-dark text-white">
      <Container>
        <h2 className="text-center fw-bold mb-2">Selected Projects</h2>
        <p className="text-center text-secondary mb-5">A few things I've built</p>

        {/* lg={4} = 3 columns | md={6} = 2 columns | default = 1 column */}
        <Row xs={1} md={2} lg={3} className="g-4">
          {projectList.map((project) => (
            <Col key={project.title}>
              <Card className="project-card h-100 bg-secondary bg-opacity-10 border-secondary text-white">
                <Card.Img
                  variant="top"
                  src={project.img}
                  alt={project.title}
                  style={{ height: '180px', objectFit: 'cover' }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold">{project.title}</Card.Title>
                  <Card.Text className="text-secondary flex-grow-1">
                    {project.description}
                  </Card.Text>
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {project.tech.map((t) => (
                      <Badge key={t} bg="primary">{t}</Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
