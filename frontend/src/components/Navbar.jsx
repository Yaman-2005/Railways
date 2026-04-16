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
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleDarkMode = () => {
    const newValue = !isDarkMode;
    setIsDarkMode(newValue);
    localStorage.setItem('darkMode', JSON.stringify(newValue));
    
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-primary-500 dark:bg-primary-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚂</span>
            <h1 className="text-xl font-bold text-white hidden sm:block">Railway Reservation</h1>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {user?.role === 'passenger' && (
              <>
                <button onClick={() => navigate('/dashboard')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Dashboard</button>
                <button onClick={() => navigate('/trains')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Find Trains</button>
                <button onClick={() => navigate('/reservations')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Reservations</button>
                <button onClick={() => navigate('/balance')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Balance</button>
              </>
            )}
            {(user?.role === 'train_official' || user?.role === 'crm_official') && (
              <>
                <button onClick={() => navigate('/dashboard')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Dashboard</button>
                <button onClick={() => navigate('/manage-trains')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Manage Trains</button>
                <button onClick={() => navigate('/reports')} className="text-white hover:bg-primary-600 px-3 py-2 rounded-lg transition">Reports</button>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white text-sm hidden sm:inline">Welcome, {user?.username}!</span>
            <button 
              onClick={toggleDarkMode} 
              className="btn-icon text-white hover:bg-primary-600"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
