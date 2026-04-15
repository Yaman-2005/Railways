import database from './db/init.js';
import { v4 as uuidv4 } from 'uuid';

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Create test users
    const passengers = [
      { id: uuidv4(), username: 'passenger1', password: 'pass123', email: 'passenger1@example.com', role: 'passenger' },
      { id: uuidv4(), username: 'passenger2', password: 'pass123', email: 'passenger2@example.com', role: 'passenger' },
      { id: uuidv4(), username: 'passenger3', password: 'pass123', email: 'passenger3@example.com', role: 'passenger' },
      { id: uuidv4(), username: 'arjun', password: 'password', email: 'arjun@example.com', role: 'passenger' },
      { id: uuidv4(), username: 'priya', password: 'password', email: 'priya@example.com', role: 'passenger' },
    ];

    const officials = [
      { id: uuidv4(), username: 'official1', password: 'pass123', email: 'official1@example.com', role: 'train_official' },
      { id: uuidv4(), username: 'official2', password: 'pass123', email: 'official2@example.com', role: 'train_official' },
      { id: uuidv4(), username: 'crm_user', password: 'pass123', email: 'crm@example.com', role: 'crm_official' },
    ];

    const allUsers = [...passengers, ...officials];

    // Insert users
    console.log('📝 Inserting users...');
    for (const user of allUsers) {
      await database.run(
        'INSERT INTO users (id, username, password, email, role, account_balance) VALUES (?, ?, ?, ?, ?, ?)',
        [user.id, user.username, user.password, user.email, user.role, 50000]
      );
    }
    console.log(`✓ Added ${allUsers.length} users`);

    // Create test trains
    const trains = [
      {
        id: uuidv4(),
        name: 'Express 101',
        from_city: 'Delhi',
        to_city: 'Mumbai',
        departure_time: '2024-04-20T08:00:00',
        arrival_time: '2024-04-20T16:00:00',
        seat_type: 'economy',
        total_seats: 150,
        available_seats: 140,
        price: 500,
        date: '2024-04-20'
      },
      {
        id: uuidv4(),
        name: 'Rajdhani Plus',
        from_city: 'Delhi',
        to_city: 'Mumbai',
        departure_time: '2024-04-20T10:30:00',
        arrival_time: '2024-04-20T18:30:00',
        seat_type: 'business',
        total_seats: 80,
        available_seats: 65,
        price: 1200,
        date: '2024-04-20'
      },
      {
        id: uuidv4(),
        name: 'Premium Express',
        from_city: 'Delhi',
        to_city: 'Mumbai',
        departure_time: '2024-04-20T12:00:00',
        arrival_time: '2024-04-20T20:00:00',
        seat_type: 'first_class',
        total_seats: 40,
        available_seats: 25,
        price: 2500,
        date: '2024-04-20'
      },
      {
        id: uuidv4(),
        name: 'Shatabdi 201',
        from_city: 'Bangalore',
        to_city: 'Chennai',
        departure_time: '2024-04-21T06:00:00',
        arrival_time: '2024-04-21T10:00:00',
        seat_type: 'business',
        total_seats: 100,
        available_seats: 78,
        price: 800,
        date: '2024-04-21'
      },
      {
        id: uuidv4(),
        name: 'Night Express',
        from_city: 'Bangalore',
        to_city: 'Hyderabad',
        departure_time: '2024-04-21T20:00:00',
        arrival_time: '2024-04-22T06:00:00',
        seat_type: 'economy',
        total_seats: 200,
        available_seats: 150,
        price: 400,
        date: '2024-04-21'
      },
      {
        id: uuidv4(),
        name: 'Kolkata Express',
        from_city: 'Delhi',
        to_city: 'Kolkata',
        departure_time: '2024-04-22T18:00:00',
        arrival_time: '2024-04-23T12:00:00',
        seat_type: 'economy',
        total_seats: 160,
        available_seats: 95,
        price: 600,
        date: '2024-04-22'
      },
      {
        id: uuidv4(),
        name: 'Chennai Racer',
        from_city: 'Mumbai',
        to_city: 'Chennai',
        departure_time: '2024-04-22T09:00:00',
        arrival_time: '2024-04-22T18:00:00',
        seat_type: 'business',
        total_seats: 75,
        available_seats: 40,
        price: 950,
        date: '2024-04-22'
      },
      {
        id: uuidv4(),
        name: 'Jaipur Local',
        from_city: 'Delhi',
        to_city: 'Jaipur',
        departure_time: '2024-04-23T07:30:00',
        arrival_time: '2024-04-23T11:30:00',
        seat_type: 'economy',
        total_seats: 120,
        available_seats: 110,
        price: 300,
        date: '2024-04-23'
      },
    ];

    // Insert trains
    console.log('🚂 Inserting trains...');
    for (const train of trains) {
      await database.run(
        `INSERT INTO trains (id, name, from_city, to_city, departure_time, arrival_time, seat_type, total_seats, available_seats, price, date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [train.id, train.name, train.from_city, train.to_city, train.departure_time, train.arrival_time, 
         train.seat_type, train.total_seats, train.available_seats, train.price, train.date]
      );
    }
    console.log(`✓ Added ${trains.length} trains`);

    // Create test reservations
    const reservations = [
      {
        id: uuidv4(),
        user_id: passengers[0].id,
        train_id: trains[0].id,
        num_tickets: 2,
        total_cost: 1000,
        status: 'confirmed',
        reservation_date: '2024-04-15'
      },
      {
        id: uuidv4(),
        user_id: passengers[0].id,
        train_id: trains[1].id,
        num_tickets: 1,
        total_cost: 1200,
        status: 'pending',
        reservation_date: '2024-04-16'
      },
      {
        id: uuidv4(),
        user_id: passengers[1].id,
        train_id: trains[0].id,
        num_tickets: 3,
        total_cost: 1500,
        status: 'confirmed',
        reservation_date: '2024-04-14'
      },
      {
        id: uuidv4(),
        user_id: passengers[1].id,
        train_id: trains[2].id,
        num_tickets: 1,
        total_cost: 2500,
        status: 'waitlisted',
        reservation_date: '2024-04-13'
      },
      {
        id: uuidv4(),
        user_id: passengers[2].id,
        train_id: trains[3].id,
        num_tickets: 2,
        total_cost: 1600,
        status: 'confirmed',
        reservation_date: '2024-04-15'
      },
      {
        id: uuidv4(),
        user_id: passengers[3].id,
        train_id: trains[4].id,
        num_tickets: 4,
        total_cost: 1600,
        status: 'confirmed',
        reservation_date: '2024-04-10'
      },
      {
        id: uuidv4(),
        user_id: passengers[4].id,
        train_id: trains[5].id,
        num_tickets: 2,
        total_cost: 1900,
        status: 'pending',
        reservation_date: '2024-04-12'
      },
    ];

    console.log('📋 Inserting reservations...');
    for (const res of reservations) {
      await database.run(
        `INSERT INTO reservations (id, user_id, train_id, num_tickets, total_cost, status, reservation_date)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [res.id, res.user_id, res.train_id, res.num_tickets, res.total_cost, res.status, res.reservation_date]
      );
    }
    console.log(`✓ Added ${reservations.length} reservations`);

    // Create test payments
    const payments = [
      {
        id: uuidv4(),
        reservation_id: reservations[0].id,
        user_id: passengers[0].id,
        amount: 500,
        payment_type: 'credit_card',
        card_last_four: '1234',
        payment_status: 'completed',
        payment_date: '2024-04-15T10:00:00'
      },
      {
        id: uuidv4(),
        reservation_id: reservations[0].id,
        user_id: passengers[0].id,
        amount: 500,
        payment_type: 'credit_card',
        card_last_four: '1234',
        payment_status: 'completed',
        payment_date: '2024-04-16T15:30:00'
      },
      {
        id: uuidv4(),
        reservation_id: reservations[2].id,
        user_id: passengers[1].id,
        amount: 1500,
        payment_type: 'crm_account',
        card_last_four: null,
        payment_status: 'completed',
        payment_date: '2024-04-14T09:15:00'
      },
      {
        id: uuidv4(),
        reservation_id: reservations[4].id,
        user_id: passengers[2].id,
        amount: 800,
        payment_type: 'credit_card',
        card_last_four: '5678',
        payment_status: 'completed',
        payment_date: '2024-04-16T11:00:00'
      },
      {
        id: uuidv4(),
        reservation_id: reservations[5].id,
        user_id: passengers[3].id,
        amount: 1600,
        payment_type: 'crm_account',
        card_last_four: null,
        payment_status: 'completed',
        payment_date: '2024-04-10T14:45:00'
      },
    ];

    console.log('💳 Inserting payments...');
    for (const payment of payments) {
      await database.run(
        `INSERT INTO payments (id, reservation_id, user_id, amount, payment_type, card_last_four, payment_status, payment_date)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [payment.id, payment.reservation_id, payment.user_id, payment.amount, payment.payment_type, 
         payment.card_last_four, payment.payment_status, payment.payment_date]
      );
    }
    console.log(`✓ Added ${payments.length} payments`);

    // Create test waitlist entries
    const waitlist = [
      {
        id: uuidv4(),
        user_id: passengers[2].id,
        train_id: trains[2].id,
        num_tickets: 2,
        position: 1
      },
    ];

    console.log('⏳ Inserting waitlist entries...');
    for (const entry of waitlist) {
      await database.run(
        `INSERT INTO waitlist (id, user_id, train_id, num_tickets, position)
         VALUES (?, ?, ?, ?, ?)`,
        [entry.id, entry.user_id, entry.train_id, entry.num_tickets, entry.position]
      );
    }
    console.log(`✓ Added ${waitlist.length} waitlist entries`);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - Users: ${allUsers.length}`);
    console.log(`   - Trains: ${trains.length}`);
    console.log(`   - Reservations: ${reservations.length}`);
    console.log(`   - Payments: ${payments.length}`);
    console.log(`   - Waitlist entries: ${waitlist.length}`);
    
    console.log('\n🔑 Test Credentials:');
    console.log('\nPassengers:');
    passengers.slice(0, 3).forEach(p => {
      console.log(`   - Username: ${p.username}, Password: pass123, Email: ${p.email}`);
    });
    console.log('\nOfficials:');
    officials.forEach(o => {
      console.log(`   - Username: ${o.username}, Password: pass123, Email: ${o.email}, Role: ${o.role}`);
    });

    await database.close();
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
