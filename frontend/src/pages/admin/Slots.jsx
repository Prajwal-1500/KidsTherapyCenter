import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';
import SimpleCrudPage from '../../components/SimpleCrudPage';
import http from '../../api/http';
import { formatDate, formatTime, toTimeOnly } from '../../utils/format';

function Slots() {
  const [doctors, setDoctors] = useState([]);
  const [doctorFilter, setDoctorFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const doctorOptions = useMemo(
    () => doctors.map((d) => ({ label: `${d.fullName || d.firstName || 'Doctor'} (#${d.doctorId})`, value: d.doctorId })),
    [doctors]
  );

  useEffect(() => {
    const loadDoctors = async () => {
      const res = await http.get('/Doctor');
      setDoctors(Array.isArray(res.data) ? res.data : []);
    };
    loadDoctors();
  }, []);

  return (
    <SimpleCrudPage
      title="Slots"
      subtitle="Create availability windows for every doctor."
      listEndpoint="/Slot"
      createEndpoint="/Slot"
      updateEndpoint="/Slot"
      deleteEndpoint="/Slot"
      idKey="slotId"
      fields={[
        { name: 'doctorId', label: 'Doctor', type: 'select', col: 6, options: doctorOptions },
        { name: 'date', label: 'Date', type: 'date', col: 6 },
        { name: 'startTime', label: 'Start time', type: 'time', col: 6 },
        { name: 'endTime', label: 'End time', type: 'time', col: 6 }
      ]}
      columns={[
        { key: 'slotId', label: 'ID' },
        { key: 'doctorId', label: 'Doctor ID' },
        { key: 'date', label: 'Date', render: (item) => formatDate(item.date) },
        { key: 'startTime', label: 'Start', render: (item) => formatTime(item.startTime) },
        { key: 'endTime', label: 'End', render: (item) => formatTime(item.endTime) },
        { key: 'isBooked', label: 'Booked', render: (item) => (item.isBooked ? 'Yes' : 'No') }
      ]}
      mapItemToForm={(item) => ({
        doctorId: item.doctorId || '',
        date: item.date || '',
        startTime: formatTime(item.startTime),
        endTime: formatTime(item.endTime)
      })}
      buildCreatePayload={(form) => ({
        doctorId: Number(form.doctorId),
        date: form.date,
        startTime: toTimeOnly(form.startTime),
        endTime: toTimeOnly(form.endTime)
      })}
      buildUpdatePayload={(form) => ({
        date: form.date,
        startTime: toTimeOnly(form.startTime),
        endTime: toTimeOnly(form.endTime)
      })}
      extraTopActions={
        <Card className="card-soft">
          <Card.Body className="d-flex flex-wrap gap-2 align-items-end">
            <Form.Group>
              <Form.Label className="mb-1">Doctor filter</Form.Label>
              <Form.Control
                placeholder="Doctor ID"
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                style={{ width: 140 }}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label className="mb-1">Date filter</Form.Label>
              <Form.Control
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </Form.Group>
            <Button
              variant="outline-secondary"
              onClick={async () => {
                if (!doctorFilter || !dateFilter) return alert('Enter doctor ID and date.');
                const res = await http.get(`/Slot/doctor/${doctorFilter}?date=${dateFilter}`);
                alert(`Fetched ${Array.isArray(res.data) ? res.data.length : 0} slots for the selected doctor/date.`);
              }}
            >
              Load doctor slots
            </Button>
          </Card.Body>
        </Card>
      }
    />
  );
}

export default Slots;
