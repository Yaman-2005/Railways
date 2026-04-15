import { useState, useEffect } from 'react';
import { reportAPI } from '../../services/api';

function ViewReports({ user }) {
  const [reportType, setReportType] = useState('reservations');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReport();
  }, [reportType]);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      let response;
      if (reportType === 'reservations') {
        response = await reportAPI.getReservationsByTrain();
        setReportData(response.data.report);
      } else if (reportType === 'revenue' && user?.role === 'crm_official') {
        response = await reportAPI.getRevenue();
        setReportData(response.data.report);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', color: '#002366' }}>Reports & Analytics</h2>

      <div className="form-card" style={{ marginBottom: '20px' }}>
        <label htmlFor="reportType">Select Report Type:</label>
        <select
          id="reportType"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          style={{ marginTop: '10px' }}
        >
          <option value="reservations">Reservations by Train</option>
          {user?.role === 'crm_official' && (
            <option value="revenue">Revenue Report</option>
          )}
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div>Loading report...</div>
      ) : !reportData || reportData.length === 0 ? (
        <div className="alert alert-info">No data available for this report</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                {reportType === 'reservations' ? (
                  <>
                    <th>Train Name</th>
                    <th>Route</th>
                    <th>Date</th>
                    <th>Departure Time</th>
                    <th>Total Seats</th>
                    <th>Available</th>
                    <th>Confirmed Bookings</th>
                    <th>Total Tickets Booked</th>
                    <th>Waitlisted</th>
                  </>
                ) : (
                  <>
                    <th>Date</th>
                    <th>Train Name</th>
                    <th>Route</th>
                    <th>Total Reservations</th>
                    <th>Total Revenue</th>
                    <th>Total Paid</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, idx) => (
                <tr key={idx}>
                  {reportType === 'reservations' ? (
                    <>
                      <td>{row.name}</td>
                      <td>{row.from_city} → {row.to_city}</td>
                      <td>{row.date}</td>
                      <td>{new Date(row.departure_time).toLocaleTimeString()}</td>
                      <td>{row.total_seats}</td>
                      <td>{row.available_seats}</td>
                      <td>{row.confirmed_reservations || 0}</td>
                      <td>{row.total_tickets_booked || 0}</td>
                      <td>{row.waitlisted_count || 0}</td>
                    </>
                  ) : (
                    <>
                      <td>{row.date}</td>
                      <td>{row.name}</td>
                      <td>{row.from_city} → {row.to_city}</td>
                      <td>{row.reservation_count}</td>
                      <td>₹{row.total_revenue?.toFixed(2) || '0.00'}</td>
                      <td>₹{row.total_paid?.toFixed(2) || '0.00'}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ViewReports;
