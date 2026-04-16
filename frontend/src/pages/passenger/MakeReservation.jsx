import { useState, useEffect } from 'react';
import { trainAPI, reservationAPI } from '../../services/api';

function MakeReservation() {
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('');
  const [numTickets, setNumTickets] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [trainDetails, setTrainDetails] = useState(null);

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    try {
      const response = await trainAPI.getSchedule();
      setTrains(response.data);
    } catch (err) {
      setError('Failed to fetch trains');
    }
  };

  const handleTrainChange = (e) => {
    const trainId = e.target.value;
    setSelectedTrain(trainId);
    const train = trains.find(t => t.id === trainId);
    setTrainDetails(train);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTrain || !numTickets) {
      setError('Please select a train and number of tickets');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await reservationAPI.makeReservation(selectedTrain, numTickets);
      setSuccess('🎉 Reservation confirmed! Check your reservations page for details.');
      setSelectedTrain('');
      setNumTickets(1);
      setTrainDetails(null);
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to make reservation');
    } finally {
      setLoading(false);
    }
  };

  const totalCost = trainDetails ? trainDetails.price * numTickets : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">🎫 Make Reservation</h1>

        {error && <div className="alert-error mb-6">{error}</div>}
        {success && <div className="alert-success mb-6">{success}</div>}

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="form-label">Select Train</label>
              <select
                value={selectedTrain}
                onChange={handleTrainChange}
                className="form-input"
                required
              >
                <option value="">-- Choose a train --</option>
                {trains.map(train => (
                  <option key={train.id} value={train.id}>
                    {train.name} ({train.from_city} → {train.to_city}) - ₹{train.price}
                  </option>
                ))}
              </select>
            </div>

            {trainDetails && (
              <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-lg border border-primary-200 dark:border-primary-700">
                <h3 className="font-bold text-primary-500 mb-4">Train Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Train Name</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{trainDetails.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Route</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{trainDetails.from_city} → {trainDetails.to_city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Departure</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{new Date(trainDetails.departure_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Seat Type</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{trainDetails.seat_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Price per Ticket</p>
                    <p className="font-semibold text-primary-500">₹{trainDetails.price}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Available Seats</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{trainDetails.available_seats}</p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="form-label">Number of Tickets</label>
              <div className="flex gap-4 items-center">
                <input
                  type="number"
                  min="1"
                  max={trainDetails?.available_seats || 1}
                  value={numTickets}
                  onChange={(e) => setNumTickets(Math.max(1, parseInt(e.target.value) || 1))}
                  className="form-input w-32"
                  required
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">Available: {trainDetails?.available_seats || 0} seats</span>
              </div>
            </div>

            {trainDetails && (
              <div className="bg-gradient-to-r from-primary-50 to-cyan-50 dark:from-primary-900/20 dark:to-cyan-900/20 p-6 rounded-lg border-2 border-primary-200 dark:border-primary-700">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">Total Cost:</span>
                  <span className="text-3xl font-bold text-primary-500">₹{totalCost}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{numTickets} ticket(s) × ₹{trainDetails.price}</p>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full text-lg py-3"
              disabled={loading || !selectedTrain}
            >
              {loading ? 'Processing...' : '✓ Confirm Reservation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MakeReservation;
