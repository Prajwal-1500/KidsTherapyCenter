import { useEffect, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { formatDate, formatCurrency } from '../../utils/format';

function MyPayments() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');

  const load = async () => {
    const res = await http.get('/Payment/my');
    setItems(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const confirm = async (intentId) => {
    try {
      await http.post('/Payment/confirm', { paymentIntentId: intentId });
      setMessage('Payment confirmed.');
      await load();
    } catch (err) {
      setMessage(err?.response?.data || err.message || 'Confirm failed');
    }
  };

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Payments</h2>

      {message ? <Alert variant={String(message).includes('confirmed') ? 'success' : 'warning'}>{String(message)}</Alert> : null}

      <Row className="g-4">
        {items.length === 0 ? (
          <Col xs={12}>
            <Card className="card-soft"><Card.Body className="empty-state">No payments found.</Card.Body></Card>
          </Col>
        ) : items.map((p) => (
          <Col lg={6} key={p.paymentId}>
            <Card className="card-soft h-100">
              <Card.Body>
                <div className="d-flex justify-content-between">
                  <h5 className="mb-0">Payment #{p.paymentId}</h5>
                  <Badge bg={p.status === 'Paid' ? 'success' : 'warning'} text={p.status === 'pending' ? 'dark' : 'light'}>
                    {p.status}
                  </Badge>
                </div>
                <div className="mt-3">Appointment: {p.appointmentId}</div>
                <div>Amount: {formatCurrency(p.amount)}</div>
                <div>Transaction ID: {p.transactionId || '-'}</div>
                <div>Paid at: {formatDate(p.paidAt)}</div>
                <div className="mt-3">
                  <Button size="sm" className="btn-brand" onClick={() => confirm(p.stripePaymentIntentId || p.paymentIntentId || p.transactionId)}>
                    Confirm payment
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </DashboardLayout>
  );
}

export default MyPayments;
