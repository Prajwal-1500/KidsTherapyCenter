import { Card } from 'react-bootstrap';

function StatCard({ title, value, note }) {
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <div className="text-uppercase small text-muted fw-semibold">{title}</div>
        
        <div className="fs-4 fw-semibold mt-2 text-dark"> {value} </div>

        {note ? <div className="text-muted mt-2">{note}</div> : null}
      </Card.Body>
    </Card>
  );
}

export default StatCard;
