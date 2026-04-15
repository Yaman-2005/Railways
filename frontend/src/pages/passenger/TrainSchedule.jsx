import { useState, useEffect } from 'react';
import { trainAPI } from '../../services/api';

function TrainSchedule() {
  const [trains, setTrains] = useState([]);
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await trainAPI.getSchedule(fromCity || undefined, toCity || undefined, date || undefined);
      setTrains(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch trains');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTrains();
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', color: '#002366' }}>Train Schedule</h2>

      <div className="form-card" style={{ marginBottom: '30px' }}>
        <form onSubmit={handleSearch}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="fromCity">From City</label>
              <input
                type="text"
                id="fromCity"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                placeholder="Enter departure city"
              />
            </div>
            <div className="form-group">
              <label htmlFor="toCity">To City</label>
              <input
                type="text"
                id="toCity"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                placeholder="Enter destination city"
              />
            </div>
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search Trains'}
          </button>
        </form>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {trains.length === 0 ? (
        <div className="alert alert-info">
          {loading ? 'Loading trains...' : 'No trains found. Try different search criteria.'}
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Train Name</th>
                <th>From → To</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Seat Type</th>
                <th>Available Seats</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {trains.map(train => (
                <tr key={train.id}>
                  <td>{train.name}</td>
                  <td>{train.from_city} → {train.to_city}</td>
                  <td>{new Date(train.departure_time).toLocaleString()}</td>
                  <td>{new Date(train.arrival_time).toLocaleString()}</td>
                  <td>{train.seat_type}</td>
                  <td>{train.available_seats} / {train.total_seats}</td>
                  <td>₹{train.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TrainSchedule;
