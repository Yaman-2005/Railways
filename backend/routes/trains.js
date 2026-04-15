import express from 'express';
import { authMiddleware, roleMiddleware } from '../middleware/auth.js';
import { 
  addTrain, 
  dropTrain, 
  getTrainSchedule
} from '../models/Train.js';

const router = express.Router();

// Get train schedule
router.get('/schedule', async (req, res) => {
  try {
    const { fromCity, toCity, date } = req.query;
    
    const trains = await getTrainSchedule(fromCity, toCity, date);
    res.json(trains);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Add train (train_official or crm_official only)
router.post('/add', authMiddleware, roleMiddleware(['train_official', 'crm_official']), async (req, res) => {
  try {
    const { name, fromCity, toCity, departureTime, arrivalTime, seatType, totalSeats, price, date } = req.body;

    if (!name || !fromCity || !toCity || !departureTime || !arrivalTime || !seatType || !totalSeats || !price || !date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const result = await addTrain(name, fromCity, toCity, departureTime, arrivalTime, seatType, totalSeats, price, date);
    if (result.success) {
      res.status(201).json({
        message: 'Train added successfully',
        trainId: result.trainId
      });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Drop train (train_official or crm_official only)
router.delete('/drop/:trainId', authMiddleware, roleMiddleware(['train_official', 'crm_official']), async (req, res) => {
  try {
    const { trainId } = req.params;

    if (!trainId) {
      return res.status(400).json({ message: 'Missing train ID' });
    }

    const result = await dropTrain(trainId);
    if (result.success) {
      res.json({ message: 'Train dropped successfully' });
    } else {
      res.status(400).json({ message: result.message });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
