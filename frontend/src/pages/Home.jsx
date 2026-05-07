import { Button, Card, Col, Container, Row, Stack } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AppNavbar from '../components/AppNavbar';
import { useAuth } from '../context/AuthContext';

function Home() {
  const { auth } = useAuth();

  return (
    <div>
      <AppNavbar />
      <div className="hero-wrap">
        <Container className="py-5">
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <div className="mb-3 badge badge-brand rounded-pill px-3 py-2">
                Special Kids Therapy Center Management System
              </div>
              <h1 className="display-4 fw-bold page-title">
                One portal for appointments, reports, therapy setup and payments.
              </h1>

            
<Stack direction="horizontal" gap={3} className="mt-4 flex-wrap">
  {auth.token ? (
    <Button
      as={Link}
      to={`/${String(auth.role || '').toLowerCase()}`}
      className="btn-brand px-4"
    >
      Open Dashboard
    </Button>
  ) : (
    <Button
      as={Link}
      to="/login"
      className="btn-brand px-5 py-2"
    >
      Get Started
    </Button>
  )}
</Stack>


            </Col>

            
<Col lg={6}>
  <Row className="g-4">

    {[
      {
        title: 'Speech Therapy',
        desc: 'Improve communication, pronunciation and language skills.'
      },
      {
        title: 'Occupational Therapy',
        desc: 'Develop daily living and motor coordination abilities.'
      },
      {
        title: 'Behavior Therapy',
        desc: 'Support emotional regulation and social interaction.'
      },
      {
        title: 'Physiotherapy',
        desc: 'Enhance movement, posture and physical strength.'
      }
    ].map((therapy) => (

      <Col md={6} key={therapy.title}>

        <Card className="therapy-card h-100 border-0">
          <Card.Body className="p-4">

            <h5 className="fw-bold mb-2">
              {therapy.title}
            </h5>

            <p className="text-muted mb-0">
              {therapy.desc}
            </p>

          </Card.Body>
        </Card>

      </Col>

    ))}

  </Row>
</Col>


          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Home;
