import express from 'express';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';
import database from '../db/init.js';

const router = express.Router();

// Get number of reservations for each departure date/train
router.get('/reservations-by-train', authMiddleware, roleMiddleware(['train_official', 'crm_official']), async (req, res) => {
  try {
    const report = await database.all(
      `SELECT 
        t.id,
        t.name,
        t.from_city,
        t.to_city,
        t.date,
        t.departure_time,
        t.total_seats,
        t.available_seats,
        COUNT(CASE WHEN r.status = 'confirmed' THEN 1 END) as confirmed_reservations,
        COUNT(CASE WHEN r.status = 'waitlisted' THEN 1 END) as waitlisted_count,
        SUM(CASE WHEN r.status = 'confirmed' THEN r.num_tickets ELSE 0 END) as total_tickets_booked
       FROM trains t
       LEFT JOIN reservations r ON t.id = r.train_id
       GROUP BY t.id, t.date
       ORDER BY t.date, t.departure_time`
    );

    res.json({
      message: 'Reservation report by train',
      report
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Get detailed reservations for a specific train
router.get('/train/:trainId', authMiddleware, roleMiddleware(['train_official', 'crm_official']), async (req, res) => {
  try {
    const { trainId } = req.params;

    const train = await database.get('SELECT * FROM trains WHERE id = ?', [trainId]);
    
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    const reservations = await database.all(
      `SELECT r.*, u.username, u.email 
       FROM reservations r
       JOIN users u ON r.user_id = u.id
       WHERE r.train_id = ? AND r.status != 'cancelled'
       ORDER BY r.created_at`,
      [trainId]
    );

    const waitlist = await database.all(
      `SELECT w.*, u.username, u.email
       FROM waitlist w
       JOIN users u ON w.user_id = u.id
       WHERE w.train_id = ?
       ORDER BY w.position`,
      [trainId]
    );

    res.json({
      train,
      confirmedReservations: reservations.filter(r => r.status === 'confirmed'),
      totalConfirmedTickets: reservations
        .filter(r => r.status === 'confirmed')
        .reduce((sum, r) => sum + r.num_tickets, 0),
      waitlist,
      waitlistCount: waitlist.length
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Revenue report
router.get('/revenue', authMiddleware, roleMiddleware(['crm_official']), async (req, res) => {
  try {
    const report = await database.all(
      `SELECT 
        DATE(t.date) as date,
        t.name,
        t.from_city,
        t.to_city,
        COUNT(r.id) as reservation_count,
        SUM(CASE WHEN r.status = 'confirmed' THEN r.total_cost ELSE 0 END) as total_revenue,
        SUM(CASE WHEN p.payment_status = 'completed' THEN p.amount ELSE 0 END) as total_paid
       FROM trains t
       LEFT JOIN reservations r ON t.id = r.train_id
       LEFT JOIN payments p ON r.id = p.reservation_id
       GROUP BY DATE(t.date), t.id
       ORDER BY DATE(t.date) DESC`
    );

    res.json({
      message: 'Revenue report',
      report
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
