import { v4 as uuidv4 } from 'uuid';
import database from '../db/init.js';
import { getAvailableSeats, updateTrainSeats, getTrain } from './Train.js';
import { updateUserBalance } from './User.js';

export async function makeReservation(userId, trainId, numTickets) {
  try {
    const train = await getTrain(trainId);
    if (!train) return { success: false, message: 'Train not found' };

    const availableSeats = await getAvailableSeats(trainId);
    const reservationId = uuidv4();
    const totalCost = numTickets * train.price;
    let status = 'confirmed';

    if (availableSeats < numTickets) {
      if (availableSeats === 0) {
        // Add to waitlist
        status = 'waitlisted';
        const position = await getWaitlistPosition(trainId);
        await database.run(
          `INSERT INTO waitlist (id, user_id, train_id, num_tickets, position)
           VALUES (?, ?, ?, ?, ?)`,
          [uuidv4(), userId, trainId, numTickets, position + 1]
        );
      } else {
        // Partial booking - book available seats
        numTickets = availableSeats;
      }
    }

    // Create reservation
    await database.run(
      `INSERT INTO reservations (id, user_id, train_id, num_tickets, total_cost, status, reservation_date)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
      [reservationId, userId, trainId, numTickets, totalCost, status]
    );

    // Update train seats only if confirmed
    if (status === 'confirmed') {
      await updateTrainSeats(trainId, numTickets);
    }

    // Update user balance (debit)
    await updateUserBalance(userId, -totalCost);

    return { success: true, reservationId, status, totalCost };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function dropReservation(userId, reservationId) {
  try {
    const reservation = await database.get(
      'SELECT * FROM reservations WHERE id = ? AND user_id = ?',
      [reservationId, userId]
    );

    if (!reservation) {
      return { success: false, message: 'Reservation not found' };
    }

    // Update user balance (refund)
    await updateUserBalance(userId, reservation.total_cost);

    // Update train seats if reservation was confirmed
    if (reservation.status === 'confirmed') {
      await database.run(
        'UPDATE trains SET available_seats = available_seats + ? WHERE id = ?',
        [reservation.num_tickets, reservation.train_id]
      );
    }

    // Mark as cancelled
    await database.run(
      'UPDATE reservations SET status = ? WHERE id = ?',
      ['cancelled', reservationId]
    );

    // Check waitlist
    const waitlist = await database.get(
      'SELECT * FROM waitlist WHERE train_id = ? ORDER BY position LIMIT 1',
      [reservation.train_id]
    );

    if (waitlist) {
      const train = await getTrain(reservation.train_id);
      if (train.available_seats >= waitlist.num_tickets) {
        // Confirm waitlisted reservation
        const newReservation = await database.run(
          `INSERT INTO reservations (id, user_id, train_id, num_tickets, total_cost, status, reservation_date)
           VALUES (?, ?, ?, ?, ?, ?, datetime('now'))`,
          [uuidv4(), waitlist.user_id, waitlist.train_id, waitlist.num_tickets, 
           waitlist.num_tickets * train.price, 'confirmed']
        );
        
        await updateTrainSeats(waitlist.train_id, waitlist.num_tickets);
        await database.run('DELETE FROM waitlist WHERE id = ?', [waitlist.id]);
      }
    }

    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function getUserReservations(userId) {
  return await database.all(
    `SELECT r.*, t.name, t.from_city, t.to_city, t.departure_time
     FROM reservations r
     JOIN trains t ON r.train_id = t.id
     WHERE r.user_id = ? AND r.status != 'cancelled'
     ORDER BY r.created_at DESC`,
    [userId]
  );
}

export async function getReservation(reservationId) {
  return await database.get(
    'SELECT * FROM reservations WHERE id = ?',
    [reservationId]
  );
}

async function getWaitlistPosition(trainId) {
  const result = await database.get(
    'SELECT MAX(position) as max_position FROM waitlist WHERE train_id = ?',
    [trainId]
  );
  return (result?.max_position || 0);
}
