import { useState, useEffect } from 'react';
import { billingAPI } from '../../services/api';

function Balance() {
  const [balanceInfo, setBalanceInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    setLoading(true);
    try {
      const response = await billingAPI.getBalance();
      setBalanceInfo(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch balance information');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8"><div className="max-w-7xl mx-auto px-4">Loading balance information...</div></div>;
  }

  if (error) {
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900"><div className="max-w-7xl mx-auto px-4 pt-8"><div className="alert-error">{error}</div></div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">💰 Account Balance & Payments</h1>

        {/* Current Balance Card */}
        <div className="card p-8 mb-12 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-2 border-green-200 dark:border-green-700">
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Your Account Balance</p>
          <p className="text-5xl font-bold text-green-600 dark:text-green-400">
            ₹{balanceInfo?.currentAccountBalance?.toFixed(2) || '0.00'}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-4">Available for reservations and payments</p>
        </div>

        {/* Reservation Balances Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">📌 Reservation Balances</h2>
          
          {!balanceInfo?.reservations || balanceInfo.reservations.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">No reservation balances found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                    <th className="table-header">Reservation ID</th>
                    <th className="table-header">Total Amount</th>
                    <th className="table-header">Amount Paid</th>
                    <th className="table-header">Balance Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {balanceInfo.reservations.map(res => (
                    <tr key={res.reservationId} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                      <td className="table-cell font-mono text-sm">{res.reservationId.substring(0, 8)}...</td>
                      <td className="table-cell">₹{res.total?.toFixed(2)}</td>
                      <td className="table-cell text-green-600 dark:text-green-400 font-semibold">₹{res.paid?.toFixed(2)}</td>
                      <td className="table-cell font-bold">
                        <span className={res.due > 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}>
                          ₹{res.due?.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Payment History Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">📜 Payment History</h2>
          
          {!balanceInfo?.paymentHistory || balanceInfo.paymentHistory.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">No payment history found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-500 dark:bg-primary-600 text-white">
                    <th className="table-header">Train</th>
                    <th className="table-header">Amount</th>
                    <th className="table-header">Payment Type</th>
                    <th className="table-header">Status</th>
                    <th className="table-header">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {balanceInfo.paymentHistory.map(payment => (
                    <tr key={payment.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                      <td className="table-cell font-semibold">{payment.train_name}</td>
                      <td className="table-cell font-bold text-primary-500">₹{payment.amount?.toFixed(2)}</td>
                      <td className="table-cell">{payment.payment_type === 'credit_card' ? '💳 Credit Card' : '🏦 CRM Account'}</td>
                      <td className="table-cell">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                          payment.payment_status === 'completed' ? 'badge-confirmed' :
                          payment.payment_status === 'pending' ? 'badge-pending' :
                          'badge-cancelled'
                        }`}>
                          {payment.payment_status.charAt(0).toUpperCase() + payment.payment_status.slice(1)}
                        </span>
                      </td>
                      <td className="table-cell">{new Date(payment.payment_date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Balance;
