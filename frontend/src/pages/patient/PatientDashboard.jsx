import { Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';

function PatientDashboard() {
  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Patient Dashboard</h2>
      <p className="text-muted mb-4">Book visits, check reports and review payments.</p>

      <Row className="g-4 mb-4">
        <Col md={4}><StatCard title="Booking" value="Online" note="Choose doctor, therapy and slot" /></Col>
        <Col md={4}><StatCard title="Reports" value="Progress" note="Read doctor findings" /></Col>
        <Col md={4}><StatCard title="Payments" value="History" note="Track all your transactions" /></Col>
      </Row>

      {/* <Card className="card-soft">
        <Card.Body>
          
        </Card.Body>
      </Card> */}
    </DashboardLayout>
  );
}

export default PatientDashboard;
