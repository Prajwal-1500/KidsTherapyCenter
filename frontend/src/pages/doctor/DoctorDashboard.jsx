
import { useEffect, useState } from 'react';
import { Alert, Card, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';
import http from '../../api/http';

function DoctorDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await http.get('/Dashboard/doctor');
        setStats(res.data);
      } catch (err) {
        setError(
          err?.response?.data ||
          err.message ||
          'Failed to load dashboard'
        );
      }
    };

    loadDashboard();
  }, []);

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">
        Doctor Dashboard
      </h2>

      <p className="text-muted mb-4">
        See your schedule, update findings and complete sessions.
      </p>

      {error ? (
        <Alert variant="warning">
          {String(error)}
        </Alert>
      ) : null}

      <Row className="g-4 mb-4">

        <Col md={3}>
          <StatCard
            title="Appointments"
            value={stats?.totalAppointments || 0}
            note="Total assigned sessions"
          />
        </Col>

        <Col md={3}>
          <StatCard
            title="Completed"
            value={stats?.completedAppointments || 0}
            note="Finished sessions"
          />
        </Col>

        <Col md={3}>
          <StatCard
            title="Pending"
            value={stats?.pendingAppointments || 0}
            note="Upcoming sessions"
          />
        </Col>

        <Col md={3}>
          <StatCard
            title="Patients"
            value={stats?.totalPatients || 0}
            note="Unique patients handled"
          />
        </Col>

      </Row>

      {/* <Card className="card-soft">
        <Card.Body>
          <div className="fw-semibold mb-2">
            Doctor Workspace
          </div>

        </Card.Body>
      </Card> */}
    </DashboardLayout>
  );
}

export default DoctorDashboard;

