import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { formatTime } from '../../utils/format';

function BookOffline() {
  const { auth } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [therapies, setTherapies] = useState([]);
  const [patientUsers, setPatientUsers] = useState([]);
  const [slots, setSlots] = useState([]);
  const [form, setForm] = useState({
    patientUserId: '',
    doctorId: '',
    therapyId: '',
    date: '',
    slotId: '',
    notes: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      const [dRes, tRes, uRes] = await Promise.all([http.get('/Doctor'), http.get('/Therapy'), http.get('/User')]);
      setDoctors(Array.isArray(dRes.data) ? dRes.data : []);
      setTherapies(Array.isArray(tRes.data) ? tRes.data : []);
      setPatientUsers((Array.isArray(uRes.data) ? uRes.data : []).filter((u) => ['Patient', 'Guardian'].includes(u.role)));
    };
    load();
  }, []);

  const loadSlots = async () => {
    if (!form.doctorId || !form.date) {
      setMessage('Please select doctor and date first.');
      return;
    }
    const res = await http.get(`/Slot/doctor/${form.doctorId}?date=${form.date}`);
    setSlots(Array.isArray(res.data) ? res.data : []);
  };

  const book = async () => {
    try {
      setMessage('');
      const payload = {
        patientId: Number(form.patientUserId || 0),
        doctorId: Number(form.doctorId),
        therapyId: Number(form.therapyId),
        slotId: Number(form.slotId),
        receptionistId: Number(auth.userId || 0),
        notes: form.notes
      };
      await http.post('/Appointment/createappointment', payload);
      setMessage('Appointment booked successfully.');
    } catch (err) {
      setMessage(err?.response?.data || err.message || 'Booking failed');
    }
  };

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Receptionist Offline Booking</h2>

      {message ? <Alert variant={String(message).includes('success') ? 'success' : 'warning'}>{String(message)}</Alert> : null}

      <Card className="card-soft">
        <Card.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Label>Patient user</Form.Label>
              <Form.Select
                value={form.patientUserId}
                onChange={(e) => setForm((p) => ({ ...p, patientUserId: e.target.value }))}
              >
                <option value="">Select patient</option>
                {patientUsers.map((u) => (
                  <option key={u.userId} value={u.userId}>
                    {u.firstName} {u.lastName} #{u.userId}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={6}>
              <Form.Label>Doctor</Form.Label>
              <Form.Select
                value={form.doctorId}
                onChange={(e) => setForm((p) => ({ ...p, doctorId: e.target.value }))}
              >
                <option value="">Select doctor</option>
                {doctors.map((d) => (
                  <option key={d.doctorId} value={d.doctorId}>
                    {d.fullName || `${d.firstName || ''} ${d.lastName || ''}`.trim()}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={6}>
              <Form.Label>Therapy</Form.Label>
              <Form.Select
                value={form.therapyId}
                onChange={(e) => setForm((p) => ({ ...p, therapyId: e.target.value }))}
              >
                <option value="">Select therapy</option>
                {therapies.map((t) => (
                  <option key={t.therapyId} value={t.therapyId}>
                    {t.name}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col md={6}>
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={form.date}
                onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              />
            </Col>

            <Col xs={12}>
              <Button className="btn-brand" onClick={loadSlots}>Load slots</Button>
            </Col>

            <Col xs={12}>
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Slot</th>
                      <th>Date</th>
                      <th>Start</th>
                      <th>End</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {slots.length === 0 ? (
                      <tr><td colSpan="6" className="text-center text-muted py-4">No slots loaded</td></tr>
                    ) : slots.map((s) => (
                      <tr key={s.slotId}>
                        <td>{s.slotId}</td>
                        <td>{s.date}</td>
                        <td>{formatTime(s.startTime)}</td>
                        <td>{formatTime(s.endTime)}</td>
                        <td>{s.isBooked ? 'Booked' : 'Available'}</td>
                        <td>
                          <Button
                            size="sm"
                            disabled={s.isBooked}
                            variant={form.slotId === String(s.slotId) ? 'success' : 'outline-primary'}
                            onClick={() => setForm((p) => ({ ...p, slotId: String(s.slotId) }))}
                          >
                            {form.slotId === String(s.slotId) ? 'Selected' : 'Choose'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Col>

            <Col xs={12}>
              <Form.Label>Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              />
            </Col>

            <Col xs={12}>
              <Button className="btn-brand" onClick={book}>Book appointment</Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </DashboardLayout>
  );
}

export default BookOffline;
