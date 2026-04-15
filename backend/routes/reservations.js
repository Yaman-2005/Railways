import express from 'express';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';
import { 
  makeReservation, 
  dropReservation, 
  getUserReservations 
} from '../models/Reservation.js';

const router = express.Router();

// Make reservation
router.post('/make', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const { trainId, numTickets } = req.body;

    if (!trainId || !numTickets) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const result = await makeReservation(req.user.userId, trainId, numTickets);
    if (result.success) {
      res.status(201).json({
        message: 'Reservation created successfully',
        reservationId: result.reservationId,
        status: result.status,
        totalCost: result.totalCost
      });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Drop reservation
router.post('/drop', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const { reservationId } = req.body;

    if (!reservationId) {
      return res.status(400).json({ message: 'Missing reservation ID' });
    }

    const result = await dropReservation(req.user.userId, reservationId);
    if (result.success) {
      res.json({ message: 'Reservation dropped successfully' });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get user reservations
router.get('/', authMiddleware, roleMiddleware(['passenger']), async (req, res) => {
  try {
    const reservations = await getUserReservations(req.user.userId);
    
    if (reservations.length === 0) {
      return res.json({ 
        message: 'No Reservations Have Been Made',
        reservations: []
      });
    }

    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
