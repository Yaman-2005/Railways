import { useState, useEffect } from 'react';
import { trainAPI } from '../../services/api';

function ManageTrains() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    fromCity: '',
    toCity: '',
    departureTime: '',
    arrivalTime: '',
    seatType: 'economy',
    totalSeats: 100,
    price: 500,
    date: ''
  });

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    setLoading(true);
    try {
      const response = await trainAPI.getSchedule();
      setTrains(response.data);
    } catch (err) {
      setError('Failed to fetch trains');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'totalSeats' ? parseInt(value) : (name === 'price' ? parseFloat(value) : value)
    });
  };

  const handleAddTrain = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await trainAPI.addTrain(formData);
      setSuccess('Train added successfully');
      setFormData({
        name: '',
        fromCity: '',
        toCity: '',
        departureTime: '',
        arrivalTime: '',
        seatType: 'economy',
        totalSeats: 100,
        price: 500,
        date: ''
      });
      setShowForm(false);
      fetchTrains();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add train');
    }
  };

  const handleDropTrain = async (trainId) => {
    if (window.confirm('Are you sure you want to delete this train?')) {
      try {
        await trainAPI.dropTrain(trainId);
        setSuccess('Train deleted successfully');
        fetchTrains();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete train');
      }
    }
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', color: '#002366' }}>Manage Trains</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <button 
        className="btn"
        style={{ marginBottom: '20px' }}
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? 'Cancel' : 'Add New Train'}
      </button>

      {showForm && (
        <div className="form-card" style={{ marginBottom: '30px' }}>
          <form onSubmit={handleAddTrain}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Train Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  name="date"
                  id="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fromCity">From City</label>
                <input
                  type="text"
                  name="fromCity"
                  id="fromCity"
                  value={formData.fromCity}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="toCity">To City</label>
                <input
                  type="text"
                  name="toCity"
                  id="toCity"
                  value={formData.toCity}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="departureTime">Departure Time</label>
                <input
                  type="datetime-local"
                  name="departureTime"
                  id="departureTime"
                  value={formData.departureTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="arrivalTime">Arrival Time</label>
                <input
                  type="datetime-local"
                  name="arrivalTime"
                  id="arrivalTime"
                  value={formData.arrivalTime}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="seatType">Seat Type</label>
                <select
                  name="seatType"
                  id="seatType"
                  value={formData.seatType}
                  onChange={handleInputChange}
                >
                  <option value="economy">Economy</option>
                  <option value="business">Business</option>
                  <option value="first_class">First Class</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="totalSeats">Total Seats</label>
                <input
                  type="number"
                  name="totalSeats"
                  id="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="price">Price per Ticket (₹)</label>
                <input
                  type="number"
                  name="price"
                  id="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  min="1"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn">Add Train</button>
          </form>
        </div>
      )}

      {loading ? (
        <div>Loading trains...</div>
      ) : trains.length === 0 ? (
        <div className="alert alert-info">No trains found</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Train Name</th>
                <th>Route</th>
                <th>Date</th>
                <th>Departure</th>
                <th>Seat Type</th>
                <th>Available</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trains.map(train => (
                <tr key={train.id}>
                  <td>{train.name}</td>
                  <td>{train.from_city} → {train.to_city}</td>
                  <td>{train.date}</td>
                  <td>{new Date(train.departure_time).toLocaleTimeString()}</td>
                  <td>{train.seat_type}</td>
                  <td>{train.available_seats} / {train.total_seats}</td>
                  <td>₹{train.price}</td>
                  <td>
                    <button
                      className="btn-danger"
                      style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                      onClick={() => handleDropTrain(train.id)}
                    >
                      Delete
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

export default ManageTrains;
