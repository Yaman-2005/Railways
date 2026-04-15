import { v4 as uuidv4 } from 'uuid';
import database from '../db/init.js';

export async function createUser(username, password, email, role) {
  try {
    const userId = uuidv4();
    await database.run(
      'INSERT INTO users (id, username, password, email, role) VALUES (?, ?, ?, ?, ?)',
      [userId, username, password, email, role]
    );
    return { success: true, userId };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function getUserBalance(userId) {
  const user = await database.get(
    'SELECT account_balance FROM users WHERE id = ?',
    [userId]
  );
  return user ? user.account_balance : 0;
}

export async function updateUserBalance(userId, amount) {
  await database.run(
    'UPDATE users SET account_balance = account_balance + ? WHERE id = ?',
    [amount, userId]
  );
}

export async function getUser(userId) {
  return await database.get(
    'SELECT id, username, email, role, account_balance, created_at FROM users WHERE id = ?',
    [userId]
  );
}
