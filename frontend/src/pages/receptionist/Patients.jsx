import { useEffect, useState } from 'react';
import { Card, Form } from 'react-bootstrap';
import DashboardLayout from '../../components/DashboardLayout';
import http from '../../api/http';

function Patients() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      const res = await http.get('/User');
      const data = Array.isArray(res.data) ? res.data : [];
      setItems(data.filter((u) => ['Patient', 'Guardian'].includes(u.role)));
    };
    load();
  }, []);

  const filtered = items.filter((u) => JSON.stringify(u).toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mb-4">
        <div>
          <h2 className="fw-bold page-title mb-2">Patients</h2>
          <div className="text-muted">Search patient and guardian users.</div>
        </div>
        <Form.Control placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ maxWidth: 280 }} />
      </div>

      <Card className="card-soft">
        <Card.Body>
          <table className="table table-hover">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Phone</th><th>Active</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan="6" className="text-center text-muted py-5">No patients found</td></tr>
              ) : filtered.map((u) => (
                <tr key={u.userId}>
                  <td>{u.userId}</td>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{u.phoneNumber || '-'}</td>
                  <td>{u.isActive ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </DashboardLayout>
  );
}

export default Patients;
