import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATABASE_PATH = path.join(__dirname, 'railway.db');

export class Database {
  constructor() {
    this.db = new sqlite3.Database(DATABASE_PATH, (err) => {
      if (err) console.error('Database opening error:', err);
      else console.log('Database connected');
    });
  }

  init() {
    return new Promise((resolve, reject) => {
      this.db.serialize(() => {
        // Users table (passengers, officials, CRM officials)
        this.db.run(`
          CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            email TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('passenger', 'train_official', 'crm_official')),
            account_balance REAL DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Sessions table
        this.db.run(`
          CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            expires_at DATETIME NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
          )
        `);

        // Trains table
        this.db.run(`
          CREATE TABLE IF NOT EXISTS trains (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            from_city TEXT NOT NULL,
            to_city TEXT NOT NULL,
            departure_time DATETIME NOT NULL,
            arrival_time DATETIME NOT NULL,
            seat_type TEXT NOT NULL,
            total_seats INTEGER NOT NULL,
            available_seats INTEGER NOT NULL,
            price REAL NOT NULL,
            date DATE NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Reservations table
        this.db.run(`
          CREATE TABLE IF NOT EXISTS reservations (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            train_id TEXT NOT NULL,
            num_tickets INTEGER NOT NULL,
            total_cost REAL NOT NULL,
            status TEXT NOT NULL CHECK(status IN ('confirmed', 'pending', 'cancelled', 'waitlisted')),
            reservation_date DATETIME NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (train_id) REFERENCES trains(id)
          )
        `);

        // Payments table
        this.db.run(`
          CREATE TABLE IF NOT EXISTS payments (
            id TEXT PRIMARY KEY,
            reservation_id TEXT NOT NULL,
            user_id TEXT NOT NULL,
            amount REAL NOT NULL,
            payment_type TEXT NOT NULL CHECK(payment_type IN ('credit_card', 'crm_account')),
            card_last_four TEXT,
            payment_status TEXT NOT NULL CHECK(payment_status IN ('completed', 'pending', 'failed')),
            payment_date DATETIME NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (reservation_id) REFERENCES reservations(id),
            FOREIGN KEY (user_id) REFERENCES users(id)
          )
        `);

        // Waitlist table
        this.db.run(`
          CREATE TABLE IF NOT EXISTS waitlist (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            train_id TEXT NOT NULL,
            num_tickets INTEGER NOT NULL,
            position INTEGER NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id),
            FOREIGN KEY (train_id) REFERENCES trains(id)
          )
        `, (err) => {
          if (err) reject(err);
          else {
            console.log('Database tables initialized successfully');
            resolve();
          }
        });
      });
    });
  }

  run(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve(this);
      });
    });
  }

  get(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  all(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  close() {
    return new Promise((resolve, reject) => {
      this.db.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

const database = new Database();
export default database;
