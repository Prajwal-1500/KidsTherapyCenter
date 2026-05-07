import { Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';

function AdminDashboard() {
  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Admin Dashboard</h2>
      <Row className="g-4 mb-4">
        <Col md={4}><StatCard title="Users" value="All roles" note="Admins, doctors, receptionists and patients" /></Col>
        <Col md={4}><StatCard title="Therapies" value="Services" note="Create and update therapy services" /></Col>
        <Col md={4}><StatCard title="Appointments" value="Appointments" note="Review booking and status changes" /></Col>
      </Row>

      {/* <Card className="card-soft">
        <Card.Body>
          
        </Card.Body>
      </Card> */}
    </DashboardLayout>
  );
}

export default AdminDashboard;
