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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">🚂 Manage Trains</h1>
          <button 
            className={showForm ? "btn-secondary" : "btn-primary"}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cancel' : '+ Add New Train'}
          </button>
        </div>

        {error && <div className="alert-error mb-6">{error}</div>}
        {success && <div className="alert-success mb-6">{success}</div>}

        {showForm && (
          <div className="card p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add New Train</h2>
            <form onSubmit={handleAddTrain} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Train Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., Express 101"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">From City</label>
                  <input
                    type="text"
                    name="fromCity"
                    value={formData.fromCity}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., Delhi"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">To City</label>
                  <input
                    type="text"
                    name="toCity"
                    value={formData.toCity}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., Mumbai"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Departure Time</label>
                  <input
                    type="datetime-local"
                    name="departureTime"
                    value={formData.departureTime}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Arrival Time</label>
                  <input
                    type="datetime-local"
                    name="arrivalTime"
                    value={formData.arrivalTime}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="form-label">Seat Type</label>
                  <select
                    name="seatType"
                    value={formData.seatType}
                    onChange={handleInputChange}
                    className="form-input"
                  >
                    <option value="economy">Economy</option>
                    <option value="business">Business</option>
                    <option value="first_class">First Class</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Total Seats</label>
                  <input
                    type="number"
                    name="totalSeats"
                    value={formData.totalSeats}
                    onChange={handleInputChange}
                    className="form-input"
                    min="1"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="form-input"
                    min="1"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-3 text-lg">
                ✓ Add Train
              </button>
            </form>
          </div>
        )}

        {loading ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">Loading trains...</p>
          </div>
        ) : trains.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">No trains found. Add your first train!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                  <th className="table-header">Train Name</th>
                  <th className="table-header">Route</th>
                  <th className="table-header">Date</th>
                  <th className="table-header">Departure</th>
                  <th className="table-header">Seat Type</th>
                  <th className="table-header">Availability</th>
                  <th className="table-header">Price</th>
                  <th className="table-header">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {trains.map(train => (
                  <tr key={train.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    <td className="table-cell font-semibold">{train.name}</td>
                    <td className="table-cell">{train.from_city} → {train.to_city}</td>
                    <td className="table-cell">{train.date}</td>
                    <td className="table-cell">{new Date(train.departure_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td className="table-cell"><span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm">{train.seat_type}</span></td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" 
                            style={{width: `${(train.available_seats / train.total_seats) * 100}%`}}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold">{train.available_seats}/{train.total_seats}</span>
                      </div>
                    </td>
                    <td className="table-cell font-bold text-primary-500">₹{train.price}</td>
                    <td className="table-cell">
                      <button
                        className="btn-danger text-sm px-3 py-2"
                        onClick={() => handleDropTrain(train.id)}
                      >
                        🗑️ Delete
                      </button>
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

export default ManageTrains;
