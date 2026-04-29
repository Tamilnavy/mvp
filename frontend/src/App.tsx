import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AppointmentBooking from './pages/AppointmentBooking';
import ReportView from './pages/ReportView';
import AddOnMarketplace from './pages/AddOnMarketplace';
import HospitalDashboard from './pages/HospitalDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/book" element={<AppointmentBooking />} />
        <Route path="/reports" element={<ReportView />} />
        <Route path="/marketplace" element={<AddOnMarketplace />} />
        <Route path="/hospital" element={<HospitalDashboard />} />
      </Routes>
    </Router>
  );
}


export default App;


