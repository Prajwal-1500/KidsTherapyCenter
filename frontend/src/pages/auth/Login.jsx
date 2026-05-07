import { useState } from 'react';
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import http from '../../api/http';
import AppNavbar from '../../components/AppNavbar';
import { useAuth } from '../../context/AuthContext';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await http.post('/Auth/login', form);
      login(res.data);
      const role = res.data.role;
      if (role === 'Admin') navigate('/admin');
      else if (role === 'Doctor') navigate('/doctor');
      else if (role === 'Receptionist') navigate('/receptionist');
      else navigate('/patient');
    } catch (err) {
      setError(err?.response?.data || 'Login failed');
    }
  };

  return (
    <>
      <AppNavbar />
      <Container className="py-5">
        <Row className="justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 72px)' }}>
          <Col md={6} lg={5}>
            <Card className="card-soft">
              <Card.Body className="p-4 p-md-5">
                <h2 className="fw-bold mb-2">Login</h2>
                <p className="text-muted mb-4">Sign in using your Therapy Center account.</p>

                {error ? <div className="alert alert-danger">{String(error)}</div> : null}

                <Form onSubmit={submit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      value={form.password}
                      onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                      required
                    />
                  </Form.Group>

                  <Button type="submit" className="btn-brand w-100">
                    Login
                  </Button>
                </Form>

                <div className="text-center mt-3">
                  New user? <Link to="/signup">Create account</Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Login;
