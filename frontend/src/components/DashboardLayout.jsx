import { Container, Row, Col } from 'react-bootstrap';
import AppNavbar from './AppNavbar';
import Sidebar from './Sidebar';

function DashboardLayout({ children }) {
  return (
    <div className="min-vh-100 bg-app">
      <AppNavbar />
      <Container fluid>
        <Row className="g-0">
          <Col lg={2} className="sidebar-col">
            <Sidebar />
          </Col>
          <Col lg={10} className="content-col p-4">
            {children}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default DashboardLayout;
