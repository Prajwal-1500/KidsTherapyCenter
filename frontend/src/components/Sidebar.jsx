import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHome, FaHeartbeat, FaUserMd, FaCalendarCheck, FaUsers, FaFileMedical, FaMoneyBillWave, FaUserShield } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const menus = {
  Admin: [
    { to: '/admin', label: 'Dashboard', icon: FaHome },
    { to: '/admin/users', label: 'Users', icon: FaUsers },
    { to: '/admin/doctors', label: 'Doctors', icon: FaUserMd },
    { to: '/admin/therapies', label: 'Therapies', icon: FaHeartbeat },
    { to: '/admin/slots', label: 'Slots', icon: FaCalendarCheck },
    { to: '/admin/appointments', label: 'Appointments', icon: FaCalendarCheck },
    { to: '/admin/findings', label: 'Findings', icon: FaFileMedical }
  ],
  Patient: [
    { to: '/patient', label: 'Dashboard', icon: FaHome },
    { to: '/patient/book', label: 'Book Appointment', icon: FaCalendarCheck },
    { to: '/patient/appointments', label: 'My Appointments', icon: FaCalendarCheck },
    { to: '/patient/reports', label: 'My Reports', icon: FaFileMedical },
    { to: '/patient/payments', label: 'Payments', icon: FaMoneyBillWave }
  ],
  Guardian: [
    { to: '/patient', label: 'Dashboard', icon: FaHome },
    { to: '/patient/book', label: 'Book Appointment', icon: FaCalendarCheck },
    { to: '/patient/appointments', label: 'My Appointments', icon: FaCalendarCheck },
    { to: '/patient/reports', label: 'My Reports', icon: FaFileMedical },
    { to: '/patient/payments', label: 'Payments', icon: FaMoneyBillWave }
  ],
  Doctor: [
    { to: '/doctor', label: 'Dashboard', icon: FaHome },
    { to: '/doctor/appointments', label: 'Appointments', icon: FaCalendarCheck },
    { to: '/doctor/findings', label: 'Findings', icon: FaFileMedical }
  ],
  Receptionist: [
    { to: '/receptionist', label: 'Dashboard', icon: FaHome },
    { to: '/receptionist/book', label: 'Offline Booking', icon: FaCalendarCheck },
    { to: '/receptionist/appointments', label: 'Appointments', icon: FaCalendarCheck },
    { to: '/receptionist/patients', label: 'Patients', icon: FaUserShield }
  ]
};

function Sidebar() {
  const { auth } = useAuth();
  const role = auth.role || localStorage.getItem('role');
  const items = menus[role] || [];

  return (
    <div className="sidebar h-100 p-3">
      <div className="fw-bold text-uppercase small text-muted mb-3">Menu</div>
      <Nav className="flex-column gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Nav.Link
              as={Link}
              to={item.to}
              key={item.to}
              className="sidebar-link d-flex align-items-center gap-2 px-3 py-2 rounded-3"
            >
              <Icon />
              <span>{item.label}</span>
            </Nav.Link>
          );
        })}
      </Nav>
    </div>
  );
}

export default Sidebar;
