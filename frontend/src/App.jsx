import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { authAPI } from './services/api';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardPassenger from './pages/passenger/Dashboard';
import TrainSchedule from './pages/passenger/TrainSchedule';
import MakeReservation from './pages/passenger/MakeReservation';
import ViewReservations from './pages/passenger/ViewReservations';
import Balance from './pages/passenger/Balance';
import Payment from './pages/passenger/Payment';
import DashboardOfficial from './pages/official/Dashboard';
import ManageTrains from './pages/official/ManageTrains';
import ViewReports from './pages/official/ViewReports';

// Components
import Navbar from './components/Navbar';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = localStorage.getItem('sessionId');
    if (sessionId) {
      authAPI.setSessionId(sessionId);
      authAPI.getCurrentUser()
        .then(res => {
          setUser(res.data);
          setIsAuthenticated(true);
        })
        .catch(() => {
          localStorage.removeItem('sessionId');
          setIsAuthenticated(false);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (sessionId, userData) => {
    authAPI.setSessionId(sessionId);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    authAPI.logout();
    authAPI.clearSessionId();
    setUser(null);
    setIsAuthenticated(false);
  };

  if (loading) {
    return <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>Loading...</div>;
  }

  return (
    <Router>
      {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        {/* Public Routes */}
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} 
        />

        {/* Passenger Routes */}
        {isAuthenticated && user?.role === 'passenger' && (
          <>
            <Route path="/dashboard" element={<DashboardPassenger user={user} />} />
            <Route path="/trains" element={<TrainSchedule />} />
            <Route path="/make-reservation" element={<MakeReservation />} />
            <Route path="/reservations" element={<ViewReservations />} />
            <Route path="/balance" element={<Balance />} />
            <Route path="/payment/:reservationId" element={<Payment />} />
          </>
        )}

        {/* Official Routes */}
        {isAuthenticated && (user?.role === 'train_official' || user?.role === 'crm_official') && (
          <>
            <Route path="/dashboard" element={<DashboardOfficial user={user} />} />
            <Route path="/manage-trains" element={<ManageTrains />} />
            <Route path="/reports" element={<ViewReports user={user} />} />
          </>
        )}

        {/* Catch all */}
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
