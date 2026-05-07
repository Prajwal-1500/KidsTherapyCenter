import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <Container className="py-5 text-center">
      <h1 className="fw-bold">404</h1>
      <p className="text-muted">The page you are looking for does not exist.</p>
      <Button as={Link} to="/" className="btn-brand">Go home</Button>
    </Container>
  );
}

export default NotFound;
