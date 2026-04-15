import { useState, useEffect } from 'react';
import { trainAPI, reservationAPI } from '../../services/api';

function MakeReservation() {
  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState('');
  const [numTickets, setNumTickets] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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

  const handleReservation = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!selectedTrain) {
      setError('Please select a train');
      return;
    }

    if (numTickets < 1) {
      setError('Number of tickets must be at least 1');
      return;
    }

    setLoading(true);
    try {
      const response = await reservationAPI.makeReservation(selectedTrain, numTickets);
      setSuccess(`Reservation ${response.data.status}! Reservation ID: ${response.data.reservationId}`);
      setSelectedTrain('');
      setNumTickets(1);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to make reservation');
    } finally {
      setLoading(false);
    }
  };

  const selectedTrainData = trains.find(t => t.id === selectedTrain);

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>Make a Reservation</h2>

      <div className="form-card">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleReservation}>
          <div className="form-group">
            <label htmlFor="train">Select Train</label>
            <select
              id="train"
              value={selectedTrain}
              onChange={(e) => setSelectedTrain(e.target.value)}
              required
            >
              <option value="">-- Select a train --</option>
              {trains.map(train => (
                <option key={train.id} value={train.id}>
                  {train.name} - {train.from_city} → {train.to_city} (Available: {train.available_seats})
                </option>
              ))}
            </select>
          </div>

          {selectedTrainData && (
            <div style={{ 
              background: '#f0f0f0', 
              padding: '15px', 
              borderRadius: '4px', 
              marginBottom: '20px' 
            }}>
              <p><strong>Train Details:</strong></p>
              <p>Departure: {new Date(selectedTrainData.departure_time).toLocaleString()}</p>
              <p>Arrival: {new Date(selectedTrainData.arrival_time).toLocaleString()}</p>
              <p>Price per ticket: ₹{selectedTrainData.price}</p>
              <p>Available seats: {selectedTrainData.available_seats}</p>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="numTickets">Number of Tickets</label>
            <input
              type="number"
              id="numTickets"
              value={numTickets}
              onChange={(e) => setNumTickets(parseInt(e.target.value) || 1)}
              min="1"
              required
            />
          </div>

          {selectedTrainData && (
            <div style={{ 
              fontSize: '1.1rem', 
              fontWeight: 'bold', 
              marginBottom: '20px',
              color: '#002366'
            }}>
              Total Cost: ₹{numTickets * selectedTrainData.price}
            </div>
          )}

          <button type="submit" className="btn" disabled={loading || !selectedTrain}>
            {loading ? 'Processing...' : 'Confirm Reservation'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default MakeReservation;
