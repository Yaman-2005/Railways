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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">📊 Reports & Analytics</h1>

        <div className="card p-6 mb-8">
          <label className="form-label">Select Report Type</label>
          <select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            className="form-input mt-2"
          >
            <option value="reservations">📌 Reservations by Train</option>
            {user?.role === 'crm_official' && (
              <option value="revenue">💰 Revenue Report</option>
            )}
          </select>
        </div>

        {error && <div className="alert-error mb-6">{error}</div>}

        {loading ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">Loading report...</p>
          </div>
        ) : !reportData || reportData.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400">No data available for this report</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                  {reportType === 'reservations' ? (
                    <>
                      <th className="table-header">Train Name</th>
                      <th className="table-header">Route</th>
                      <th className="table-header">Date</th>
                      <th className="table-header">Departure Time</th>
                      <th className="table-header">Total Seats</th>
                      <th className="table-header">Available</th>
                      <th className="table-header">Confirmed</th>
                      <th className="table-header">Booked</th>
                      <th className="table-header">Waitlisted</th>
                    </>
                  ) : (
                    <>
                      <th className="table-header">Date</th>
                      <th className="table-header">Train Name</th>
                      <th className="table-header">Route</th>
                      <th className="table-header">Reservations</th>
                      <th className="table-header">Total Revenue</th>
                      <th className="table-header">Total Paid</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {reportData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    {reportType === 'reservations' ? (
                      <>
                        <td className="table-cell font-semibold">{row.name}</td>
                        <td className="table-cell">{row.from_city} → {row.to_city}</td>
                        <td className="table-cell">{row.date}</td>
                        <td className="table-cell">{new Date(row.departure_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
                        <td className="table-cell font-semibold">{row.total_seats}</td>
                        <td className="table-cell text-green-600 dark:text-green-400">{row.available_seats}</td>
                        <td className="table-cell"><span className="badge-confirmed">{row.confirmed_reservations || 0}</span></td>
                        <td className="table-cell font-semibold">{row.total_tickets_booked || 0}</td>
                        <td className="table-cell"><span className="badge-waitlisted">{row.waitlisted_count || 0}</span></td>
                      </>
                    ) : (
                      <>
                        <td className="table-cell">{row.date}</td>
                        <td className="table-cell font-semibold">{row.name}</td>
                        <td className="table-cell">{row.from_city} → {row.to_city}</td>
                        <td className="table-cell">{row.reservation_count}</td>
                        <td className="table-cell font-bold text-primary-500">₹{row.total_revenue?.toFixed(2) || '0.00'}</td>
                        <td className="table-cell font-bold text-green-600 dark:text-green-400">₹{row.total_paid?.toFixed(2) || '0.00'}</td>
                      </>
                    )}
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

export default ViewReports;
