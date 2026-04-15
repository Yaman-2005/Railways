import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) {
      const isDark = JSON.parse(saved);
      setIsDarkMode(isDark);
      if (isDark) {
        document.body.classList.add('dark-mode');
      }
    }
  }, []);

  const toggleDarkMode = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    localStorage.setItem('darkMode', JSON.stringify(newValue));
    
    if (newValue) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="navbar">
      <h1>🚂 Railway Reservation System</h1>
      <ul className="nav-links">
        <li>
          <span>Welcome, {user?.username}</span>
        </li>
        {user?.role === 'passenger' && (
          <>
            <li><a onClick={() => navigate('/dashboard')}>Dashboard</a></li>
            <li><a onClick={() => navigate('/trains')}>Find Trains</a></li>
            <li><a onClick={() => navigate('/reservations')}>My Reservations</a></li>
            <li><a onClick={() => navigate('/balance')}>Balance</a></li>
          </>
        )}
        {(user?.role === 'train_official' || user?.role === 'crm_official') && (
          <>
            <li><a onClick={() => navigate('/dashboard')}>Dashboard</a></li>
            <li><a onClick={() => navigate('/manage-trains')}>Manage Trains</a></li>
            <li><a onClick={() => navigate('/reports')}>Reports</a></li>
          </>
        )}
        <li>
          <button className="dark-mode-toggle" onClick={toggleDarkMode} title="Toggle Dark Mode">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </li>
        <li><button onClick={handleLogout}>Logout</button></li>
      </ul>
    </div>
  );
}

export default Navbar;
