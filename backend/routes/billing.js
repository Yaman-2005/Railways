import express from 'express';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';
import { 
  makePayment, 
  getReservationBalance,
  getUserPaymentHistory
} from '../models/Payment.js';
import { getUserReservations } from '../models/Reservation.js';
import { getUser } from '../models/User.js';

const router = express.Router();

// Make payment
router.post('/pay', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const { reservationId, amount, paymentType, cardLastFour } = req.body;

    if (!reservationId || !amount || !paymentType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!['credit_card', 'crm_account'].includes(paymentType)) {
      return res.status(400).json({ message: 'Invalid payment type' });
    }

    const result = await makePayment(req.user.userId, reservationId, amount, paymentType, cardLastFour);
    if (result.success) {
      res.json({
        message: result.message,
        paymentId: result.paymentId,
        paymentStatus: result.paymentStatus
      });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get balance information
router.get('/balance', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const user = await getUser(req.user.userId);
    const reservations = await getUserReservations(req.user.userId);
    const paymentHistory = await getUserPaymentHistory(req.user.userId);

    const balanceInfo = {
      currentAccountBalance: user.account_balance,
      reservations: await Promise.all(reservations.map(async (res) => {
        const balance = await getReservationBalance(res.id);
        return balance;
      })),
      paymentHistory
    };

    res.json(balanceInfo);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get reservation balance
router.get('/reservation/:reservationId', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const { reservationId } = req.params;
    const balance = await getReservationBalance(reservationId);
    
    if (!balance) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    res.json(balance);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
