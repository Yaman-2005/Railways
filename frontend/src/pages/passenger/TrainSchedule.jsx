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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">🚆 Train Schedule</h1>

        {/* Search Form */}
        <div className="card p-6 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="form-label">From City</label>
                <input
                  type="text"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  placeholder="e.g., Delhi"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">To City</label>
                <input
                  type="text"
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  placeholder="e.g., Mumbai"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="form-input"
                />
              </div>
              <div className="flex items-end">
                <button type="submit" className="btn-primary w-full" disabled={loading}>
                  {loading ? 'Searching...' : 'Search'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {error && <div className="alert-error mb-6">{error}</div>}

        {/* Trains Table */}
        {trains.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {loading ? 'Loading trains...' : 'No trains found. Try different search criteria.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                  <th className="table-header">Train Name</th>
                  <th className="table-header">Route</th>
                  <th className="table-header">Departure</th>
                  <th className="table-header">Arrival</th>
                  <th className="table-header">Type</th>
                  <th className="table-header">Availability</th>
                  <th className="table-header">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {trains.map(train => (
                  <tr key={train.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    <td className="table-cell font-semibold">{train.name}</td>
                    <td className="table-cell">{train.from_city} → {train.to_city}</td>
                    <td className="table-cell">{new Date(train.departure_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td className="table-cell">{new Date(train.arrival_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                    <td className="table-cell"><span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-lg text-sm">{train.seat_type}</span></td>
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

export default TrainSchedule;
