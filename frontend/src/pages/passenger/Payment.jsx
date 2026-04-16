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
    return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-8"><div className="max-w-2xl mx-auto px-4">Loading...</div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">💳 Make Payment</h1>

        {error && <div className="alert-error mb-6">{error}</div>}
        {success && <div className="alert-success mb-6">{success}</div>}

        <div className="card p-8">
          {/* Reservation Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-700 mb-8">
            <h3 className="font-bold text-lg text-blue-900 dark:text-blue-300 mb-4">📋 Reservation Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 dark:text-gray-300">Total Amount:</span>
                <span className="font-semibold text-gray-900 dark:text-white">₹{balance.total?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 dark:text-gray-300">Already Paid:</span>
                <span className="font-semibold text-green-600 dark:text-green-400">₹{balance.paid?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-blue-200 dark:border-blue-700">
                <span className="text-lg font-bold text-gray-900 dark:text-white">Balance Due:</span>
                <span className="text-2xl font-bold text-red-600 dark:text-red-400">₹{balance.due?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handlePayment} className="space-y-6">
            <div>
              <label className="form-label">Payment Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 dark:text-gray-400">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  step="0.01"
                  max={balance.due}
                  className="form-input pl-8"
                  placeholder="0.00"
                  required
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Maximum: ₹{balance.due?.toFixed(2)}</p>
            </div>

            <div>
              <label className="form-label">Payment Method</label>
              <select
                value={paymentType}
                onChange={(e) => setPaymentType(e.target.value)}
                className="form-input"
              >
                <option value="credit_card">💳 Credit Card</option>
                <option value="crm_account">🏦 CRM Account</option>
              </select>
            </div>

            {paymentType === 'credit_card' && (
              <div>
                <label className="form-label">Credit Card Number</label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, ''))}
                  placeholder="1234 5678 9012 3456"
                  maxLength="16"
                  className="form-input"
                  required
                />
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Last 4 digits will be saved for security</p>
              </div>
            )}

            {/* Payment Summary */}
            <div className="bg-gradient-to-r from-primary-50 to-cyan-50 dark:from-primary-900/20 dark:to-cyan-900/20 p-6 rounded-lg border-2 border-primary-200 dark:border-primary-700">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">You will pay</p>
              <p className="text-3xl font-bold text-primary-500">₹{parseFloat(amount || 0).toFixed(2)}</p>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                className="btn-primary flex-1 py-3 text-lg"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <span className="animate-spin">⏳</span>
                    Processing...
                  </span>
                ) : (
                  '✓ Make Payment'
                )}
              </button>
              <button
                type="button"
                className="btn-secondary flex-1 py-3 text-lg"
                onClick={() => navigate('/reservations')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Payment;
