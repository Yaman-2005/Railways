import { useNavigate } from 'react-router-dom';

function DashboardOfficial({ user }) {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>
        Welcome, {user?.username}!
      </h2>
      
      <div className="dashboard">
        <div className="card">
          <h3>🚂 Manage Trains</h3>
          <p>Add new trains, update schedules, or remove existing train routes.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/manage-trains')}
          >
            Manage Trains
          </button>
        </div>

        <div className="card">
          <h3>📊 Reports & Analytics</h3>
          <p>View detailed reports on reservations, occupancy, and revenue.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/reports')}
          >
            View Reports
          </button>
        </div>

        {user?.role === 'crm_official' && (
          <div className="card">
            <h3>💼 CRM Functions</h3>
            <p>Access additional CRM-specific functions and controls.</p>
            <button 
              className="card-btn" 
              onClick={() => navigate('/reports')}
            >
              CRM Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardOfficial;
