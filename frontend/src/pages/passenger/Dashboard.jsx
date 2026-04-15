import { useNavigate } from 'react-router-dom';

function DashboardPassenger({ user }) {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>
        Welcome, {user?.username}!
      </h2>
      
      <div className="dashboard">
        <div className="card">
          <h3>🔍 Find Trains</h3>
          <p>Search and view available train schedules for your journey.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/trains')}
          >
            View Schedules
          </button>
        </div>

        <div className="card">
          <h3>🎫 Make Reservation</h3>
          <p>Reserve tickets for your preferred train and date.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/make-reservation')}
          >
            Make Reservation
          </button>
        </div>

        <div className="card">
          <h3>📋 My Reservations</h3>
          <p>View all your current reservations and booking details.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/reservations')}
          >
            View Reservations
          </button>
        </div>

        <div className="card">
          <h3>💰 Balance & Payments</h3>
          <p>Check your account balance and payment history.</p>
          <button 
            className="card-btn" 
            onClick={() => navigate('/balance')}
          >
            View Balance
          </button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPassenger;
