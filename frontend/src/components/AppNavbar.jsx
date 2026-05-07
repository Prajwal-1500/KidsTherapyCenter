import { Container, Navbar, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AppNavbar() {
  const { auth, logout } = useAuth();

  return (
    <Navbar expand="lg" className="navbar-dark app-navbar">
      <Container fluid className="px-4">
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          Therapy Center
        </Navbar.Brand>

        <div className="ms-auto d-flex align-items-center gap-3">
          {auth.role ? (
            <>
              <Badge bg="light" text="dark" className="px-3 py-2">
                {auth.firstName || 'User'} · {auth.role}
              </Badge>
              <Button variant="outline-light" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="outline-light" size="sm">
                Login
              </Button>
              <Button as={Link} to="/signup" variant="light" size="sm">
                Signup
              </Button>
            </>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
