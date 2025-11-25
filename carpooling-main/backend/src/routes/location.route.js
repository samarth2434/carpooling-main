import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// Driver location schema
const locationSchema = new mongoose.Schema({
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Driver',
    required: true
  },
  rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride',
    required: true
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Location = mongoose.model('Location', locationSchema);

// Update driver location
router.post('/update', async (req, res) => {
  try {
    const { driverId, rideId, latitude, longitude } = req.body;
    
    // Update or create location
    const location = await Location.findOneAndUpdate(
      { driverId, rideId },
      { latitude, longitude, timestamp: new Date() },
      { upsert: true, new: true }
    );
    
    res.json({
      success: true,
      location
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update location',
      error: error.message
    });
  }
});

// Get driver location
router.get('/:rideId/:driverId', async (req, res) => {
  try {
    const { rideId, driverId } = req.params;
    
    const location = await Location.findOne({ rideId, driverId })
      .sort({ timestamp: -1 });
    
    if (!location) {
      return res.status(404).json({
        success: false,
        message: 'Location not found'
      });
    }
    
    res.json({
      success: true,
      location
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch location',
      error: error.message
    });
  }
});

export default router;
