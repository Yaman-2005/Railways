import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { reservationAPI } from '../../services/api';

function ViewReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const response = await reservationAPI.getUserReservations();
      setReservations(response.data.reservations || response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch reservations');
    } finally {
      setLoading(false);
    }
  };

  const handleDropReservation = async (reservationId) => {
    if (window.confirm('Are you sure you want to cancel this reservation?')) {
      try {
        await reservationAPI.dropReservation(reservationId);
        setReservations(reservations.filter(r => r.id !== reservationId));
        alert('Reservation cancelled successfully');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to cancel reservation');
      }
    }
  };

  if (loading) {
    return <div className="container" style={{ paddingTop: '20px' }}>Loading reservations...</div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>My Reservations</h2>

      {error && <div className="alert alert-error">{error}</div>}

      {reservations.length === 0 ? (
        <div className="alert alert-info">
          No Reservations Have Been Made
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Train</th>
                <th>Route</th>
                <th>Date & Time</th>
                <th>Tickets</th>
                <th>Cost</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map(res => (
                <tr key={res.id}>
                  <td>{res.name}</td>
                  <td>{res.from_city} → {res.to_city}</td>
                  <td>{new Date(res.departure_time).toLocaleString()}</td>
                  <td>{res.num_tickets}</td>
                  <td>₹{res.total_cost}</td>
                  <td>
                    <span className={`badge badge-${res.status}`}>
                      {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                      onClick={() => navigate(`/payment/${res.id}`)}
                    >
                      Pay
                    </button>
                    <button
                      className="btn-danger"
                      style={{ padding: '6px 12px', fontSize: '0.9rem', marginLeft: '5px' }}
                      onClick={() => handleDropReservation(res.id)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewReservations;
