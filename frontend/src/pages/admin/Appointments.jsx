import { useEffect, useState } from 'react';
import { Badge, Button, Card, Form } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { formatDate, formatTime } from '../../utils/format';

function Appointments() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');

  const load = async () => {
    const res = await http.get('/Appointment');
    setItems(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = items.filter((item) => JSON.stringify(item).toLowerCase().includes(search.toLowerCase()));

  const action = async (url, method = 'put') => {
    try {
      if (method === 'put') await http.put(url);
      else await http.delete(url);
      await load();
    } catch (err) {
      alert(err?.response?.data || err.message || 'Action failed');
    }
  };

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold page-title mb-2">Appointments</h2>
          <div className="text-muted">Admin can review, cancel, complete or delete appointments.</div>
        </div>
        <div className="d-flex gap-2">
          <Form.Control placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Button variant="outline-secondary" onClick={load}>Refresh</Button>
        </div>
      </div>

      <Card className="card-soft">
        <Card.Body>
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Therapy</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="9" className="text-center text-muted py-5">No appointments found</td></tr>
              ) : filtered.map((a) => (
                <tr key={a.appointmentId}>
                  <td>{a.appointmentId}</td>
                  <td>{a.patientId}</td>
                  <td>{a.doctorId}</td>
                  <td>{a.therapyId}</td>
                  <td>{formatDate(a.appointmentDate)}</td>
                  <td>{`${formatTime(a.startTime)} - ${formatTime(a.endTime)}`}</td>
                  <td><Badge bg={a.status === 'Completed' ? 'success' : a.status === 'Cancelled' ? 'danger' : 'warning'} text={a.status === 'Scheduled' ? 'dark' : 'light'}>{a.status}</Badge></td>
                  <td style={{ maxWidth: 220 }}>{a.notes || '-'}</td>
                  <td>
                    <div className="d-flex flex-wrap gap-2">
                      <Button size="sm" variant="success" onClick={() => action(`/Appointment/${a.appointmentId}/complete`)}>Complete</Button>
                      <Button size="sm" variant="warning" onClick={() => action(`/Appointment/${a.appointmentId}/cancel`)}>Cancel</Button>
                      <Button size="sm" variant="danger" onClick={() => action(`/Appointment/${a.appointmentId}`, 'delete')}>Delete</Button>
                    </div>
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
