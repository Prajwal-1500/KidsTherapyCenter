import { useEffect, useState } from 'react';
import { Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { formatDate } from '../../utils/format';

function MyReports() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await http.get('/DoctorFinding/my-report');
      setItems(Array.isArray(res.data) ? res.data : []);
    };
    load();
  }, []);

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">My Reports</h2>
      <p className="text-muted mb-4">Doctor observations and recommendations.</p>

      <Row className="g-4">
        {items.length === 0 ? (
          <Col xs={12}>
            <Card className="card-soft"><Card.Body className="empty-state">No reports available yet.</Card.Body></Card>
          </Col>
        ) : items.map((item) => (
          <Col lg={6} key={item.findingId}>
            <Card className="card-soft h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">Appointment #{item.appointmentId}</h5>
                  <span className="text-muted small">{formatDate(item.createdAt)}</span>
                </div>
                <div className="mb-2"><strong>Observations:</strong> {item.observations || '-'}</div>
                <div className="mb-2"><strong>Recommendations:</strong> {item.recommendations || '-'}</div>
                <div><strong>Next session:</strong> {formatDate(item.nextSessionDate)}</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </DashboardLayout>
  );
}

export default MyReports;
