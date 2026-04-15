# Railway Reservation System

A full-stack web application for managing train reservations with role-based access control.

## Features

### Passenger Functions
- **User Registration & Login** - Create account with passenger role
- **View Train Schedule** - Search trains by route and date
- **Make Reservation** - Book tickets with automatic waitlisting
- **View Reservations** - See all current reservations with status
- **Drop Reservation** - Cancel reservations with refunds
- **View Account Balance** - Check payment history and balance
- **Make Payments** - Pay via credit card or CRM account

### Train Official Functions
- **Add Train** - Create new train routes with schedules
- **Drop Train** - Remove trains from schedule
- **View Reports** - See reservations by train with occupancy

### CRM Official Functions
- All Train Official functions
- **Revenue Reports** - View revenue and payment analytics

## Project Structure

```
railway/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── db/
│   │   └── init.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Train.js
│   │   ├── Reservation.js
│   │   └── Payment.js
│   └── routes/
│       ├── auth.js
│       ├── trains.js
│       ├── reservations.js
│       ├── billing.js
│       └── reports.js
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── Register.jsx
│   │       ├── passenger/
│   │       │   ├── Dashboard.jsx
│   │       │   ├── TrainSchedule.jsx
│   │       │   ├── MakeReservation.jsx
│   │       │   ├── ViewReservations.jsx
│   │       │   ├── Balance.jsx
│   │       │   └── Payment.jsx
│   │       └── official/
│   │           ├── Dashboard.jsx
│   │           ├── ManageTrains.jsx
│   │           └── ViewReports.jsx
```

## Tech Stack

- **Frontend**: React 18 + Vite + React Router + Axios
- **Backend**: Express.js + SQLite3
- **Database**: SQLite3 (lightweight, file-based)
- **Authentication**: Session-based (24-hour expiry)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
npm run dev  # or: npm start
```

The backend will start on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Trains
- `GET /api/trains/schedule?fromCity=X&toCity=Y&date=Z` - Get train schedule
- `POST /api/trains/add` - Add new train (officials only)
- `DELETE /api/trains/drop/:trainId` - Remove train (officials only)

### Reservations
- `POST /api/reservations/make` - Create reservation
- `POST /api/reservations/drop` - Cancel reservation
- `GET /api/reservations` - Get user reservations

### Billing
- `POST /api/billing/pay` - Make payment
- `GET /api/billing/balance` - Get account balance
- `GET /api/billing/reservation/:id` - Get reservation balance

### Reports
- `GET /api/reports/reservations-by-train` - Reservation report
- `GET /api/reports/train/:id` - Train detail report
- `GET /api/reports/revenue` - Revenue report (CRM only)

## Database Schema

### Users Table
- Stores user credentials and roles
- Roles: passenger, train_official, crm_official

### Trains Table
- Train schedule information
- Seat availability and pricing

### Reservations Table
- User reservations
- Status: confirmed, pending, cancelled, waitlisted

### Payments Table
- Payment history
- Payment types: credit_card, crm_account

### Waitlist Table
- Automatic waitlisting when trains are full
- Position-based ordering

### Sessions Table
- User session management
- 24-hour expiry

## Usage Guide

### For Passengers

1. **Register**: Go to Register page, select "Passenger" role
2. **Login**: Use credentials to login
3. **Search Trains**: Navigate to "Find Trains"
4. **Book**: Make reservations from available trains
5. **Pay**: Go to "Balance" and pay reservation fees
6. **Cancel**: View reservations and cancel if needed

### For Train Officials

1. **Register**: Register with "Train Official" role
2. **Add Trains**: Go to "Manage Trains" and add new routes
3. **View Reports**: Check occupancy and reservations

### For CRM Officials

1. **Register**: Register with "CRM Official" role
2. **All Official Functions**: Plus revenue analytics

## Default Test Accounts

After running `npm run seed`, you can use these accounts:

**Passengers**:
- Username: passenger1, Password: pass123
- Username: passenger2, Password: pass123  
- Username: arjun, Password: password

**Train Official**:
- Username: official1, Password: pass123

**CRM Official**:
- Username: crm_user, Password: pass123

Each seeded account has:
- Account balance: ₹50,000
- Multiple reservations
- Payment history data
- Waitlist entries

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Backend (Seed Test Data - Optional)
```bash
cd backend
npm run seed
```

### Terminal 3 - Frontend
```bash
cd frontend
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Features Implemented

✅ Login/Logout with session management
✅ Role-based access control (RBAC)
✅ Make reservations with automatic waitlist
✅ Drop/cancel reservations with refunds
✅ Display train schedules with filtering
✅ Display current reservations
✅ Display balance and payment history
✅ Make payments with payment tracking
✅ Add/remove trains (officials)
✅ Display reports (occupancy, revenue)
✅ **Dark Mode** 🌙 with localStorage persistence
✅ **Test Data Seeding** with pre-populated trains, users, and reservations
✅ Responsive UI with modern styling

## Future Enhancements

- Email notifications for reservations
- SMS alerts
- Advanced filtering and search
- Payment gateway integration
- Admin dashboard
- Seat selection interface
- Multi-language support
- Mobile app

## License

MIT
