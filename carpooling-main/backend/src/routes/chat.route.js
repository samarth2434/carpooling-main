import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// Simple chat message schema
const messageSchema = new mongoose.Schema({
  rideId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ride',
    required: true
  },
  senderId: {
    type: String,
    required: true
  },
  senderName: {
    type: String,
    required: true
  },
  senderType: {
    type: String,
    enum: ['user', 'driver'],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Message = mongoose.model('Message', messageSchema);

// Get messages for a ride
router.get('/messages/:rideId', async (req, res) => {
  try {
    const { rideId } = req.params;
    const messages = await Message.find({ rideId })
      .sort({ timestamp: 1 })
      .limit(100);
    
    res.json({
      success: true,
      messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
      error: error.message
    });
  }
});

// Send a message
router.post('/messages', async (req, res) => {
  try {
    const { rideId, senderId, senderName, senderType, message } = req.body;
    
    const newMessage = new Message({
      rideId,
      senderId,
      senderName,
      senderType,
      message
    });
    
    await newMessage.save();
    
    res.json({
      success: true,
      message: newMessage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to send message',
      error: error.message
    });
  }
});

export default router;
