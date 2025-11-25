import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Ride from './src/models/offer-rides.model.js';
import Driver from './src/models/driver.model.js';

dotenv.config();

async function checkRides() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get all rides with driver populated
    const rides = await Ride.find({}).populate('driver');
    
    console.log(`📊 Total Rides: ${rides.length}\n`);
    
    rides.forEach((ride, index) => {
      console.log(`\n🚗 Ride ${index + 1}:`);
      console.log(`   ID: ${ride._id}`);
      console.log(`   From: ${ride.from || 'EMPTY'}`);
      console.log(`   To: ${ride.to || 'EMPTY'}`);
      console.log(`   Date: ${ride.date}`);
      console.log(`   Time: ${ride.time}`);
      console.log(`   Transport: ${ride.transport}`);
      console.log(`   Passengers: ${ride.passengers}`);
      console.log(`   Contribution: ₹${ride.contribution}`);
      console.log(`   Driver: ${ride.driver ? ride.driver.name : 'NO DRIVER'}`);
      console.log(`   Driver ID: ${ride.driver ? ride.driver._id : 'NULL'}`);
    });

    // Check Hardik specifically
    const hardik = await Driver.findOne({ name: /hardik/i });
    if (hardik) {
      console.log(`\n\n👤 Hardik Details:`);
      console.log(`   ID: ${hardik._id}`);
      console.log(`   Name: ${hardik.name}`);
      console.log(`   Email: ${hardik.email}`);
      
      const hardikRides = await Ride.find({ driver: hardik._id });
      console.log(`\n   Hardik's Rides: ${hardikRides.length}`);
      hardikRides.forEach((ride, i) => {
        console.log(`   ${i+1}. ${ride.from || 'NO FROM'} → ${ride.to || 'NO TO'} (${ride.date})`);
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

checkRides();
