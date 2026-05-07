import { useEffect, useState } from 'react';
import { Badge, Card } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { formatDate, formatTime } from '../../utils/format';

function MyAppointments() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await http.get('/Appointment/my');
      setItems(Array.isArray(res.data) ? res.data : []);
    };
    load();
  }, []);

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">My Appointments</h2>
      <p className="text-muted mb-4">Track your therapy sessions and status.</p>

      <Card className="card-soft">
        <Card.Body>
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor</th>
                <th>Therapy</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan="7" className="text-center text-muted py-5">No appointments found</td></tr>
              ) : items.map((a) => (
                <tr key={a.appointmentId}>
                  <td>{a.appointmentId}</td>
                  <td>{a.doctorId}</td>
                  <td>{a.therapyId}</td>
                  <td>{formatDate(a.appointmentDate)}</td>
                  <td>{`${formatTime(a.startTime)} - ${formatTime(a.endTime)}`}</td>
                  <td><Badge bg="warning" text="dark">{a.status}</Badge></td>
                  <td>{a.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </DashboardLayout>
  );
}

export default MyAppointments;
