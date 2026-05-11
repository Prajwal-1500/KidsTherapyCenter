
import { useEffect, useState } from 'react';
import { Alert, Col, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import StatCard from '../../components/StatCard';
import http from '../../api/http';

function PatientDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await http.get('/Dashboard/patient');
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
        Patient Dashboard
      </h2>

      <p className="text-muted mb-4">
        Book visits, check reports and review payments.
      </p>

      {error ? (
        <Alert variant="warning">
          {String(error)}
        </Alert>
      ) : null}

      <Row className="g-4 mb-4">

        <Col md={3}>
          <StatCard
            title="Total Appointments"
            value={stats?.totalAppointments || 0}
            note="All your bookings"
          />
        </Col>

        <Col md={3}>
          <StatCard
            title="Completed"
            value={stats?.completedAppointments || 0}
            note="Sessions completed"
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
            title="Cancelled"
            value={stats?.cancelledAppointments || 0}
            note="Cancelled bookings"
          />
        </Col>

      </Row>
    </DashboardLayout>
  );
}

export default PatientDashboard;

