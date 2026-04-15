import { v4 as uuidv4 } from 'uuid';
import database from '../db/init.js';
import { getReservation } from './Reservation.js';

export async function makePayment(userId, reservationId, amount, paymentType, cardLastFour = null) {
  try {
    const reservation = await getReservation(reservationId);
    
    if (!reservation) {
      return { success: false, message: 'Reservation not found' };
    }

    if (reservation.user_id !== userId) {
      return { success: false, message: 'Unauthorized' };
    }

    const paymentId = uuidv4();
    const paymentDate = new Date();
    
    // Validate payment amount
    if (amount <= 0 || amount > reservation.total_cost) {
      return { success: false, message: 'Invalid payment amount' };
    }

    // Process payment (in real system, connect to payment gateway)
    const paymentStatus = validatePayment(paymentType, cardLastFour) ? 'completed' : 'failed';

    await database.run(
      `INSERT INTO payments (id, reservation_id, user_id, amount, payment_type, card_last_four, payment_status, payment_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [paymentId, reservationId, userId, amount, paymentType, cardLastFour, paymentStatus, paymentDate]
    );

    return { 
      success: true, 
      paymentId, 
      paymentStatus,
      message: paymentStatus === 'completed' ? 'Payment successful' : 'Payment failed'
    };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function getReservationBalance(reservationId) {
  const reservation = await database.get(
    'SELECT * FROM reservations WHERE id = ?',
    [reservationId]
  );

  if (!reservation) return null;

  const payments = await database.all(
    'SELECT SUM(amount) as paid FROM payments WHERE reservation_id = ? AND payment_status = ?',
    [reservationId, 'completed']
  );

  const paid = payments[0]?.paid || 0;
  const due = reservation.total_cost - paid;

  return {
    reservationId,
    total: reservation.total_cost,
    paid,
    due,
    paymentHistory: await database.all(
      'SELECT id, amount, payment_type, payment_status, payment_date FROM payments WHERE reservation_id = ?',
      [reservationId]
    )
  };
}

export async function getUserPaymentHistory(userId) {
  return await database.all(
    `SELECT p.*, r.train_id, t.name as train_name
     FROM payments p
     JOIN reservations r ON p.reservation_id = r.id
     JOIN trains t ON r.train_id = t.id
     WHERE p.user_id = ?
     ORDER BY p.payment_date DESC`,
    [userId]
  );
}

function validatePayment(paymentType, cardLastFour) {
  // In production, integrate with actual payment gateway
  if (paymentType === 'credit_card' && !cardLastFour) {
    return false;
  }
  return true;
}
