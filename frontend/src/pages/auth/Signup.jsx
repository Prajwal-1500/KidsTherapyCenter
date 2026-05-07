import { useState } from 'react';
import { Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import http from '../../api/http';
import AppNavbar from '../../components/AppNavbar';

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'Patient',
    phoneNumber: ''
  });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await http.post('/Auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err?.response?.data || 'Signup failed');
    }
  };

  return (
    <>
      <AppNavbar />
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="card-soft">
              <Card.Body className="p-4 p-md-5">
                <h2 className="fw-bold mb-2">Signup</h2>

                {error ? <div className="alert alert-danger">{String(error)}</div> : null}

                <Form onSubmit={submit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Label>First name</Form.Label>
                      <Form.Control
                        value={form.firstName}
                        onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                        required
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Last name</Form.Label>
                      <Form.Control
                        value={form.lastName}
                        onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                        required
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        required
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Phone</Form.Label>
                      <Form.Control
                        value={form.phoneNumber}
                        onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))}
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        value={form.password}
                        onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                        required
                      />
                    </Col>
                    <Col md={6}>
                      <Form.Label>Role</Form.Label>
                      <Form.Select
                        value={form.role}
                        onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                      >
                        <option value="Patient">Patient</option>
                        <option value="Guardian">Guardian</option>
                      </Form.Select>
                    </Col>
                  </Row>

                  <Button type="submit" className="btn-brand w-100 mt-4">
                    Create account
                  </Button>
                </Form>

                <div className="text-center mt-3">
                  Already have an account? <Link to="/login">Login</Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Signup;
