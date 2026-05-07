import { useEffect, useMemo, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Form, Row, Table } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { formatTime } from '../../utils/format';

function BookAppointment() {
  const { auth } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [therapies, setTherapies] = useState([]);
  const [slots, setSlots] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedTherapy, setSelectedTherapy] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      const [dRes, tRes] = await Promise.all([http.get('/Doctor'), http.get('/Therapy')]);
      setDoctors(Array.isArray(dRes.data) ? dRes.data : []);
      setTherapies(Array.isArray(tRes.data) ? tRes.data : []);
    };
    load();
  }, []);

  const doctorOptions = useMemo(() => doctors, [doctors]);
  const therapyOptions = useMemo(() => therapies, [therapies]);

  const loadSlots = async () => {
    if (!selectedDoctor || !selectedDate) {
      setMessage('Select doctor and date first.');
      return;
    }
    setLoadingSlots(true);
    setMessage('');
    try {
      const res = await http.get(`/Slot/doctor/${selectedDoctor}?date=${selectedDate}`);
      setSlots(Array.isArray(res.data) ? res.data : []);
      setSelectedSlot(null);
    } catch (err) {
      setMessage(err?.response?.data || err.message || 'Failed to load slots');
    } finally {
      setLoadingSlots(false);
    }
  };

  const book = async () => {
    if (!selectedSlot || !selectedTherapy) {
      setMessage('Pick a therapy and a slot.');
      return;
    }

    try {
      const payload = {
        patientId: Number(auth.userId || 0),
        doctorId: Number(selectedDoctor),
        therapyId: Number(selectedTherapy),
        slotId: Number(selectedSlot.slotId),
        receptionistId: 0,
        notes
      };
      await http.post('/Appointment/createappointment', payload);
      setMessage('Appointment booked successfully.');
      setNotes('');
      await loadSlots();
    } catch (err) {
      setMessage(err?.response?.data || err.message || 'Booking failed');
    }
  };

  return (
    <DashboardLayout>
      <h2 className="fw-bold page-title mb-2">Book Appointment</h2>
      <p className="text-muted mb-4">Choose doctor, therapy and slot from availability.</p>

      {message ? <Alert variant={String(message).includes('success') ? 'success' : 'warning'}>{String(message)}</Alert> : null}

      <Row className="g-4">
        <Col lg={5}>
          <Card className="card-soft h-100">
            <Card.Body>
              <h5 className="mb-3">Booking details</h5>

              <Form.Group className="mb-3">
                <Form.Label>Doctor</Form.Label>
                <Form.Select value={selectedDoctor} onChange={(e) => setSelectedDoctor(e.target.value)}>
                  <option value="">Select doctor</option>
                  {doctorOptions.map((d) => (
                    <option key={d.doctorId} value={d.doctorId}>
                      {d.fullName || `${d.firstName || ''} ${d.lastName || ''}`.trim()} #{d.doctorId}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Therapy</Form.Label>
                <Form.Select value={selectedTherapy} onChange={(e) => setSelectedTherapy(e.target.value)}>
                  <option value="">Select therapy</option>
                  {therapyOptions.map((t) => (
                    <option key={t.therapyId} value={t.therapyId}>
                      {t.name} ({t.durationMinutes} min)
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>
                <Form.Control type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
              </Form.Group>

              <Button className="btn-brand w-100" onClick={loadSlots} disabled={loadingSlots}>
                {loadingSlots ? 'Loading slots...' : 'Load available slots'}
              </Button>

              <Form.Group className="mt-3">
                <Form.Label>Notes</Form.Label>
                <Form.Control as="textarea" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </Form.Group>

              <Button className="btn-brand w-100 mt-3" onClick={book}>
                Book selected slot
              </Button>

            </Card.Body>
          </Card>
        </Col>

        <Col lg={7}>
          <Card className="card-soft h-100">
            <Card.Body>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="mb-0">Available slots</h5>
                {selectedSlot ? <Badge bg="success">Selected #{selectedSlot.slotId}</Badge> : null}
              </div>

              <Table responsive hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Date</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {slots.length === 0 ? (
                    <tr><td colSpan="6" className="text-center text-muted py-5">Load slots to continue</td></tr>
                  ) : slots.map((slot) => (
                    <tr key={slot.slotId}>
                      <td>{slot.slotId}</td>
                      <td>{slot.date}</td>
                      <td>{formatTime(slot.startTime)}</td>
                      <td>{formatTime(slot.endTime)}</td>
                      <td>{slot.isBooked ? 'Booked' : 'Available'}</td>
                      <td>
                        <Button
                          size="sm"
                          variant={selectedSlot?.slotId === slot.slotId ? 'success' : 'outline-primary'}
                          disabled={slot.isBooked}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {selectedSlot?.slotId === slot.slotId ? 'Chosen' : 'Select'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
}

export default BookAppointment;
