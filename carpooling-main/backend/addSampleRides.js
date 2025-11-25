import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Ride from './src/models/offer-rides.model.js';

dotenv.config();

// Generate dates starting from today
const today = new Date();
const getDate = (daysFromNow) => {
  const date = new Date(today);
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split('T')[0]; // Format: YYYY-MM-DD
};

const sampleRides = [
  {
    from: "Chandigarh, Chandigarh, India",
    to: "New Delhi, Delhi, India",
    passengers: 3,
    date: getDate(1),
    time: "09:00 AM",
    transport: "Car",
    contribution: 500,
    driver: new mongoose.Types.ObjectId(), // Dummy driver ID
  },
  {
    from: "Mumbai, Maharashtra, India",
    to: "Pune, Maharashtra, India",
    passengers: 2,
    date: getDate(2),
    time: "10:30 AM",
    transport: "Sedan",
    contribution: 400,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Bengaluru, Karnataka, India",
    to: "Chennai, Tamil Nadu, India",
    passengers: 4,
    date: getDate(3),
    time: "08:00 AM",
    transport: "Car",
    contribution: 800,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Chandigarh, Chandigarh, India",
    to: "Shimla, Himachal Pradesh, India",
    passengers: 3,
    date: getDate(5),
    time: "07:00 AM",
    transport: "Car",
    contribution: 600,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "New Delhi, Delhi, India",
    to: "Jaipur, Rajasthan, India",
    passengers: 2,
    date: getDate(4),
    time: "11:00 AM",
    transport: "Sedan",
    contribution: 450,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Noida, Uttar Pradesh, India",
    to: "Agra, Uttar Pradesh, India",
    passengers: 3,
    date: getDate(6),
    time: "06:30 AM",
    transport: "Car",
    contribution: 550,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Gurgaon, Haryana, India",
    to: "Chandigarh, Chandigarh, India",
    passengers: 2,
    date: getDate(7),
    time: "09:30 AM",
    transport: "Sedan",
    contribution: 500,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Kolkata, West Bengal, India",
    to: "Darjeeling, West Bengal, India",
    passengers: 4,
    date: getDate(8),
    time: "05:00 AM",
    transport: "Car",
    contribution: 1200,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Delhi, Delhi, India",
    to: "Chandigarh, Chandigarh, India",
    passengers: 3,
    date: getDate(2),
    time: "02:00 PM",
    transport: "Car",
    contribution: 450,
    driver: new mongoose.Types.ObjectId(),
  },
  {
    from: "Chandigarh, Chandigarh, India",
    to: "Delhi, Delhi, India",
    passengers: 2,
    date: getDate(3),
    time: "06:00 AM",
    transport: "Sedan",
    contribution: 480,
    driver: new mongoose.Types.ObjectId(),
  }
];

async function addSampleRides() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing rides (optional)
    await Ride.deleteMany({});
    console.log('🗑️  Cleared existing rides');

    // Add sample rides
    const rides = await Ride.insertMany(sampleRides);
    console.log(`✅ Added ${rides.length} sample rides`);

    console.log('\nSample rides with future dates:');
    rides.forEach((ride, index) => {
      console.log(`${index + 1}. ${ride.from} → ${ride.to} (${ride.date} at ${ride.time})`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addSampleRides();
