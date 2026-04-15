# QUICK START GUIDE

## Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```

**Expected Output:**
```
✓ Server running on http://localhost:5000
✓ Database initialized
```

---

## Step 2: Seed Test Data (Optional but Recommended)

In a new terminal, while the backend is running:

```bash
cd backend
npm run seed
```

**Expected Output:**
```
✓ Added 8 users
✓ Added 8 trains
✓ Added 7 reservations
✓ Added 5 payments
✓ Added 1 waitlist entries

🔑 Test Credentials:
Passengers:
   - Username: passenger1, Password: pass123
   - Username: passenger2, Password: pass123
   - Username: arjun, Password: password

Officials:
   - Username: official1, Password: pass123, Role: train_official
   - Username: crm_user, Password: pass123, Role: crm_official
```

---

## Step 3: Frontend Setup (In another terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
  ➜  Local:   http://localhost:3000/
```

---

## Step 4: Test the Application

1. Open browser at `http://localhost:3000`
2. Use seeded credentials to login or create a new account
3. Toggle Dark Mode with the 🌙/☀️ button in the navbar

---

## Features Added in This Version

### Dark Mode 🌙
- Click the moon/sun icon in the navbar to toggle dark mode
- Preference is saved in browser localStorage
- Applies to all pages and components
- Smooth transitions between modes

### Test Data 📊
- Pre-populated with 8 trains across multiple routes
- Sample passengers with existing reservations
- Payment history for analysis
- Waitlist entries to test that feature
- Train officials and CRM officials accounts

---

## Step 5: Populate Sample Data (Backend Console - Without Seeding)

If you prefer to manually test, create data by making these API calls:

### Add a Train (as Train Official)
```bash
curl -X POST http://localhost:5000/api/trains/add \
  -H "Content-Type: application/json" \
  -H "X-Session-Id: YOUR_SESSION_ID" \
  -d '{
    "name": "Express 101",
    "fromCity": "Delhi",
    "toCity": "Mumbai",
    "departureTime": "2024-04-20T08:00:00",
    "arrivalTime": "2024-04-20T16:00:00",
    "seatType": "economy",
    "totalSeats": 150,
    "price": 500,
    "date": "2024-04-20"
  }'
```

### Make a Reservation (as Passenger)
```bash
curl -X POST http://localhost:5000/api/reservations/make \
  -H "Content-Type: application/json" \
  -H "X-Session-Id: YOUR_SESSION_ID" \
  -d '{
    "trainId": "TRAIN_ID_HERE",
    "numTickets": 2
  }'
```

---

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use:

**Backend**: Edit `server.js` and change PORT
```javascript
const PORT = process.env.PORT || 8000;
```

**Frontend**: Edit `vite.config.js` and change port
```javascript
server: {
  port: 3001,
  proxy: { ... }
}
```

### Database Issues
If you get database errors:
1. Delete `backend/railway.db` file
2. Restart the backend server
3. Database will be recreated with empty schema
4. Run `npm run seed` to populate test data

### Dark Mode Not Working
- Clear browser cache and cookies
- Check localStorage is enabled in browser
- Try a different browser

### CORS Errors
Make sure:
1. Backend is running on port 5000
2. Frontend is running on port 3000
3. Backend CORS is properly configured

### Connection Refused
- Check if both servers are running
- Verify no firewall is blocking connections
- Check browser console for error details

---

## API Testing with Postman

**Base URL**: `http://localhost:5000/api`

**Headers**: Add to all requests after login:
```
X-Session-Id: YOUR_SESSION_ID_FROM_LOGIN
Content-Type: application/json
```

---

## Project Structure Overview

```
d:\Railway\
├── backend/                 # Express server
│   ├── db/                 # Database initialization
│   ├── middleware/         # Authentication
│   ├── models/             # Data models
│   ├── routes/             # API endpoints
│   ├── seed.js             # Test data seeding script
│   └── server.js           # Main server file
│
├── frontend/               # React application
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API service
│   │   └── index.css      # Global styles (with dark mode)
│   └── vite.config.js     # Vite configuration
│
└── README.md              # Full documentation
```

---

## Key Features to Try

### Passenger Features:
1. ✓ Register and login with dark mode toggle
2. ✓ View train schedules (try different filters)
3. ✓ Make multiple reservations
4. ✓ View your reservations with status badges
5. ✓ Check account balance and payment history
6. ✓ Make payments with different methods
7. ✓ Cancel reservations and get refunds
8. ✓ Test waitlisting (book last remaining seat)

### Train Official Features:
1. ✓ Add new trains with different seat types
2. ✓ View reservation reports by train
3. ✓ See occupancy rates and waitlist
4. ✓ Delete trains from schedule

### CRM Official Features:
1. ✓ All Train Official features
2. ✓ View revenue reports and analytics
3. ✓ Track payment collection

### UI Features:
1. ✓ Toggle dark mode (saves preference)
2. ✓ Responsive design
3. ✓ Form validation
4. ✓ Status badges with color coding
5. ✓ Alert messages (success, error, info)

---

## Sample Test Scenarios

### Scenario 1: Book a Train
1. Login as `passenger1` (pass123)
2. Go to "Find Trains"
3. Select any train and book 2 tickets
4. Go to "My Reservations" to see booking
5. Click "Pay" to make a payment

### Scenario 2: Manage Train Schedule
1. Login as `official1` (pass123)
2. Go to "Manage Trains"
3. Click "Add New Train"
4. Fill in train details and submit
5. View reports to see bookings

### Scenario 3: View Analytics
1. Login as `crm_user` (pass123)
2. Go to "Reports"
3. Select different report types
4. Toggle to "Revenue Report" to see earnings
5. Toggle dark mode to see the beautiful dark UI

### Scenario 4: Test Waitlist
1. Login as `passenger3` (pass123)
2. Find a nearly full train (look for low available seats)
3. Try to book more seats than available
4. Reservation will be marked as "waitlisted"
5. Another user can cancel to free up a seat

---

## Support

For issues or questions:
1. Check the error message in browser console
2. Check backend terminal for server logs
3. Ensure database file exists: `backend/railway.db`
4. Verify all dependencies are installed
5. Try the test seeded accounts first

---

## Next Steps

1. **Production Deployment**
   - Use PostgreSQL instead of SQLite
   - Add JWT tokens instead of sessions
   - Setup Redis for session management

2. **Enhancement**
   - Add email notifications
   - Implement seat selection interactive UI
   - Add payment gateway integration
   - Create admin dashboard for statistics

3. **Security**
   - Add password hashing (bcrypt)
   - Implement rate limiting
   - Add HTTPS
   - Setup CSRF protection
   - Add input sanitization

4. **Frontend Improvements**
   - Add animations on transitions
   - Implement error boundaries
   - Add loading skeletons
   - Progressive Web App (PWA) support

---

## Dark Mode Implementation

The dark mode is fully implemented with:
- CSS custom properties (variables) for easy theming
- LocalStorage persistence
- Smooth transitions
- Support for all UI elements
- Accessible contrast ratios
- Toggle button in navbar

Toggle dark mode anytime by clicking the 🌙/☀️ button!

---

Happy coding! 🚂✨
