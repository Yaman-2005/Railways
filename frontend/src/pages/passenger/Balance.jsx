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
    return <div className="container" style={{ paddingTop: '20px' }}>Loading balance information...</div>;
  }

  if (error) {
    return <div className="container"><div className="alert alert-error">{error}</div></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>Account Balance & Payments</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="card">
          <h3>Account Balance</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#002366' }}>
            ₹{balanceInfo?.currentAccountBalance?.toFixed(2) || '0.00'}
          </p>
        </div>
      </div>

      <h3 style={{ marginTop: '30px', marginBottom: '15px', color: '#002366' }}>Reservation Balances</h3>
      
      {!balanceInfo?.reservations || balanceInfo.reservations.length === 0 ? (
        <div className="alert alert-info">
          No reservation balances found.
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Reservation ID</th>
                <th>Total Amount</th>
                <th>Amount Paid</th>
                <th>Balance Due</th>
              </tr>
            </thead>
            <tbody>
              {balanceInfo.reservations.map(res => (
                <tr key={res.reservationId}>
                  <td>{res.reservationId.substring(0, 8)}...</td>
                  <td>₹{res.total?.toFixed(2)}</td>
                  <td>₹{res.paid?.toFixed(2)}</td>
                  <td style={{ color: res.due > 0 ? '#d9534f' : '#5cb85c', fontWeight: 'bold' }}>
                    ₹{res.due?.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginTop: '30px', marginBottom: '15px', color: '#002366' }}>Payment History</h3>
      
      {!balanceInfo?.paymentHistory || balanceInfo.paymentHistory.length === 0 ? (
        <div className="alert alert-info">
          No payment history found.
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Train</th>
                <th>Amount</th>
                <th>Payment Type</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {balanceInfo.paymentHistory.map(payment => (
                <tr key={payment.id}>
                  <td>{payment.train_name}</td>
                  <td>₹{payment.amount?.toFixed(2)}</td>
                  <td>{payment.payment_type === 'credit_card' ? 'Credit Card' : 'CRM Account'}</td>
                  <td>
                    <span className={`badge badge-${payment.payment_status}`}>
                      {payment.payment_status.charAt(0).toUpperCase() + payment.payment_status.slice(1)}
                    </span>
                  </td>
                  <td>{new Date(payment.payment_date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Balance;
