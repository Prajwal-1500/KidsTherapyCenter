import { Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';

function DoctorDashboard() {
  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Doctor Dashboard</h2>
      <p className="text-muted mb-4">See your schedule, update findings and complete sessions.</p>

      <Row className="g-4 mb-4">
        <Col md={4}><StatCard title="Today" value="Appointments" note="Open schedule for the day" /></Col>
        <Col md={4}><StatCard title="Findings" value="Reports" note="Create and edit session notes" /></Col>
        <Col md={4}><StatCard title="Status" value="Complete" note="Finish sessions from the queue" /></Col>
      </Row>

      <Card className="card-soft">
        <Card.Body>
          <div className="fw-semibold mb-2">What you can do here</div>
          <div className="text-muted">Use the appointments page to complete sessions and findings page for notes.</div>
        </Card.Body>
      </Card>
    </DashboardLayout>
  );
}

export default DoctorDashboard;
