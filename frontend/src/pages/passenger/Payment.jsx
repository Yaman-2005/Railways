import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { billingAPI } from '../../services/api';

function Payment() {
  const { reservationId } = useParams();
  const navigate = useNavigate();
  const [balance, setBalance] = useState(null);
  const [amount, setAmount] = useState('');
  const [paymentType, setPaymentType] = useState('credit_card');
  const [cardNumber, setCardNumber] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBalance();
  }, [reservationId]);

  const fetchBalance = async () => {
    try {
      const response = await billingAPI.getReservationBalance(reservationId);
      setBalance(response.data);
      setAmount(response.data.due.toString());
    } catch (err) {
      setError('Failed to fetch reservation balance');
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setError('');

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (parseFloat(amount) > balance.due) {
      setError('Payment amount cannot exceed balance due');
      return;
    }

    if (paymentType === 'credit_card' && !cardNumber) {
      setError('Please enter credit card number');
      return;
    }

    setLoading(true);
    try {
      const cardLastFour = cardNumber ? cardNumber.slice(-4) : null;
      const response = await billingAPI.makePayment(
        reservationId,
        parseFloat(amount),
        paymentType,
        cardLastFour
      );

      setSuccess(response.data.message);
      setTimeout(() => {
        navigate('/reservations');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  if (!balance) {
    return <div className="container" style={{ paddingTop: '20px' }}>Loading...</div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px', color: '#002366' }}>Make Payment</h2>

      <div className="form-card">
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
          <h3 style={{ marginTop: 0, color: '#002366' }}>Reservation Summary</h3>
          <p><strong>Total Amount:</strong> ₹{balance.total?.toFixed(2)}</p>
          <p><strong>Already Paid:</strong> ₹{balance.paid?.toFixed(2)}</p>
          <p style={{ fontSize: '1.2rem', color: '#d9534f', fontWeight: 'bold' }}>
            <strong>Balance Due:</strong> ₹{balance.due?.toFixed(2)}
          </p>
        </div>

        <form onSubmit={handlePayment}>
          <div className="form-group">
            <label htmlFor="amount">Payment Amount (₹)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              max={balance.due}
              required
            />
            <small>Maximum: ₹{balance.due?.toFixed(2)}</small>
          </div>

          <div className="form-group">
            <label htmlFor="paymentType">Payment Type</label>
            <select
              id="paymentType"
              value={paymentType}
              onChange={(e) => setPaymentType(e.target.value)}
            >
              <option value="credit_card">Credit Card</option>
              <option value="crm_account">CRM Account</option>
            </select>
          </div>

          {paymentType === 'credit_card' && (
            <div className="form-group">
              <label htmlFor="cardNumber">Credit Card Number</label>
              <input
                type="text"
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, ''))}
                placeholder="1234 5678 9012 3456"
                maxLength="16"
                required
              />
              <small>Last 4 digits will be saved</small>
            </div>
          )}

          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', color: '#002366' }}>
            You will pay: ₹{parseFloat(amount || 0).toFixed(2)}
          </div>

          <div className="button-group">
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Processing...' : 'Make Payment'}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/reservations')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Payment;
