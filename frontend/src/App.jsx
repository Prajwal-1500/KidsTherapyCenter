import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import NotFound from './pages/NotFound';

import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import Doctors from './pages/admin/Doctors';
import Therapies from './pages/admin/Therapies';
import Slots from './pages/admin/Slots';
import AdminAppointments from './pages/admin/Appointments';
import Findings from './pages/admin/Findings';

import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import MyAppointments from './pages/patient/MyAppointments';
import MyReports from './pages/patient/MyReports';
import MyPayments from './pages/patient/MyPayments';

import DoctorDashboard from './pages/doctor/DoctorDashboard';
import DoctorAppointments from './pages/doctor/Appointments';
import DoctorFindings from './pages/doctor/Findings';

import ReceptionistDashboard from './pages/receptionist/ReceptionistDashboard';
import BookOffline from './pages/receptionist/BookOffline';
import ReceptionistAppointments from './pages/receptionist/Appointments';
import Patients from './pages/receptionist/Patients';

function DashboardHomeRedirect() {
  const { auth } = useAuth();
  const role = auth.role || localStorage.getItem('role');

  if (role === 'Admin') return <Navigate to="/admin" replace />;
  if (role === 'Doctor') return <Navigate to="/doctor" replace />;
  if (role === 'Receptionist') return <Navigate to="/receptionist" replace />;
  if (role === 'Patient' || role === 'Guardian') return <Navigate to="/patient" replace />;
  return <Home />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardHomeRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/admin" element={<ProtectedRoute roles={['Admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute roles={['Admin']}><Users /></ProtectedRoute>} />
      <Route path="/admin/doctors" element={<ProtectedRoute roles={['Admin']}><Doctors /></ProtectedRoute>} />
      <Route path="/admin/therapies" element={<ProtectedRoute roles={['Admin']}><Therapies /></ProtectedRoute>} />
      <Route path="/admin/slots" element={<ProtectedRoute roles={['Admin']}><Slots /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute roles={['Admin']}><AdminAppointments /></ProtectedRoute>} />
      <Route path="/admin/findings" element={<ProtectedRoute roles={['Admin']}><Findings /></ProtectedRoute>} />

      <Route path="/patient" element={<ProtectedRoute roles={['Patient', 'Guardian']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/book" element={<ProtectedRoute roles={['Patient', 'Guardian']}><BookAppointment /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute roles={['Patient', 'Guardian']}><MyAppointments /></ProtectedRoute>} />
      <Route path="/patient/reports" element={<ProtectedRoute roles={['Patient', 'Guardian']}><MyReports /></ProtectedRoute>} />
      <Route path="/patient/payments" element={<ProtectedRoute roles={['Patient', 'Guardian']}><MyPayments /></ProtectedRoute>} />

      <Route path="/doctor" element={<ProtectedRoute roles={['Doctor']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute roles={['Doctor']}><DoctorAppointments /></ProtectedRoute>} />
      <Route path="/doctor/findings" element={<ProtectedRoute roles={['Doctor']}><DoctorFindings /></ProtectedRoute>} />

      <Route path="/receptionist" element={<ProtectedRoute roles={['Receptionist']}><ReceptionistDashboard /></ProtectedRoute>} />
      <Route path="/receptionist/book" element={<ProtectedRoute roles={['Receptionist']}><BookOffline /></ProtectedRoute>} />
      <Route path="/receptionist/appointments" element={<ProtectedRoute roles={['Receptionist']}><ReceptionistAppointments /></ProtectedRoute>} />
      <Route path="/receptionist/patients" element={<ProtectedRoute roles={['Receptionist']}><Patients /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
