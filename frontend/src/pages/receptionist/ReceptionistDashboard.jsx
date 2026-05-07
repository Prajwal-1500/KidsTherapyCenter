import { Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';

function ReceptionistDashboard() {
  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Receptionist Dashboard</h2>
      <p className="text-muted mb-4">Handle patient coordination and appointment workflow.</p>

      <Row className="g-4 mb-4">
        <Col md={4}><StatCard title="Booking" value="Assistance" note="Support appointment handling" /></Col>
        <Col md={4}><StatCard title="Appointments" value="Monitoring" note="View and cancel bookings" /></Col>
        <Col md={4}><StatCard title="Patients" value="Lookup" note="Find registered users" /></Col>
      </Row>

      {/* <Card className="card-soft">
        <Card.Body>
          
        </Card.Body>
      </Card> */}
    </DashboardLayout>
  );
}

export default ReceptionistDashboard;
