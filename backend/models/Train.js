import { v4 as uuidv4 } from 'uuid';
import database from '../db/init.js';

export async function addTrain(name, fromCity, toCity, departureTime, arrivalTime, seatType, totalSeats, price, date) {
  try {
    const trainId = uuidv4();
    await database.run(
      `INSERT INTO trains (id, name, from_city, to_city, departure_time, arrival_time, seat_type, total_seats, available_seats, price, date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [trainId, name, fromCity, toCity, departureTime, arrivalTime, seatType, totalSeats, totalSeats, price, date]
    );
    return { success: true, trainId };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function dropTrain(trainId) {
  try {
    await database.run('DELETE FROM trains WHERE id = ?', [trainId]);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function getTrainSchedule(fromCity = null, toCity = null, date = null) {
  let query = 'SELECT * FROM trains WHERE 1=1';
  const params = [];

  if (fromCity) {
    query += ' AND from_city = ?';
    params.push(fromCity);
  }
  if (toCity) {
    query += ' AND to_city = ?';
    params.push(toCity);
  }
  if (date) {
    query += ' AND date = ?';
    params.push(date);
  }

  query += ' ORDER BY departure_time';
  
  return await database.all(query, params);
}

export async function getTrain(trainId) {
  return await database.get('SELECT * FROM trains WHERE id = ?', [trainId]);
}

export async function updateTrainSeats(trainId, numSeats) {
  await database.run(
    'UPDATE trains SET available_seats = available_seats - ? WHERE id = ?',
    [numSeats, trainId]
  );
}

export async function getAvailableSeats(trainId) {
  const train = await database.get('SELECT available_seats FROM trains WHERE id = ?', [trainId]);
  return train ? train.available_seats : 0;
}
