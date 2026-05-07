import { useEffect, useState } from 'react';
import { Badge, Button, Card } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { formatDate, formatTime } from '../../utils/format';

function Appointments() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await http.get('/Appointment/doctor');
    setItems(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const complete = async (id) => {
    await http.put(`/Appointment/${id}/complete`);
    await load();
  };

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Doctor Appointments</h2>
      <p className="text-muted mb-4">Review assigned appointments and complete sessions.</p>

      <Card className="card-soft">
        <Card.Body>
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Therapy</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Notes</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan="8" className="text-center text-muted py-5">No appointments found</td></tr>
              ) : items.map((a) => (
                <tr key={a.appointmentId}>
                  <td>{a.appointmentId}</td>
                  <td>{a.patientId}</td>
                  <td>{a.therapyId}</td>
                  <td>{formatDate(a.appointmentDate)}</td>
                  <td>{`${formatTime(a.startTime)} - ${formatTime(a.endTime)}`}</td>
                  <td><Badge bg="warning" text="dark">{a.status}</Badge></td>
                  <td>{a.notes || '-'}</td>
                  <td>
                    <Button size="sm" className="btn-brand" onClick={() => complete(a.appointmentId)}>
                      Complete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </DashboardLayout>
  );
}

export default Appointments;
