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
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8"><div className="max-w-7xl mx-auto px-4">Loading reservations...</div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">📋 My Reservations</h1>

        {error && <div className="alert-error mb-6">{error}</div>}

        {reservations.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-lg">No reservations yet. Start making your first reservation!</p>
            <button 
              onClick={() => navigate('/make-reservation')}
              className="btn-primary mt-4"
            >
              Make Reservation
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                  <th className="table-header">Train</th>
                  <th className="table-header">Route</th>
                  <th className="table-header">Departure</th>
                  <th className="table-header">Tickets</th>
                  <th className="table-header">Cost</th>
                  <th className="table-header">Status</th>
                  <th className="table-header">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {reservations.map(res => (
                  <tr key={res.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    <td className="table-cell font-semibold">{res.name}</td>
                    <td className="table-cell">{res.from_city} → {res.to_city}</td>
                    <td className="table-cell">{new Date(res.departure_time).toLocaleString()}</td>
                    <td className="table-cell">{res.num_tickets}</td>
                    <td className="table-cell font-bold text-primary-500">₹{res.total_cost}</td>
                    <td className="table-cell">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        res.status === 'confirmed' ? 'badge-confirmed' :
                        res.status === 'pending' ? 'badge-pending' :
                        res.status === 'waitlisted' ? 'badge-waitlisted' :
                        'badge-cancelled'
                      }`}>
                        {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                      </span>
                    </td>
                    <td className="table-cell">
                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/payment/${res.id}`)}
                          className="btn-secondary text-sm px-3 py-2"
                        >
                          Pay
                        </button>
                        <button
                          onClick={() => handleDropReservation(res.id)}
                          className="btn-danger text-sm px-3 py-2"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewReservations;
