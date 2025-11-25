import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Ride from './src/models/offer-rides.model.js';
import Driver from './src/models/driver.model.js';

dotenv.config();

async function cleanupAndCheck() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Find all drivers
    const drivers = await Driver.find({});
    console.log('\n📋 Registered Drivers:');
    drivers.forEach((driver, index) => {
      console.log(`${index + 1}. ${driver.name} (${driver.email}) - ID: ${driver._id}`);
    });

    // Find Hardik
    const hardik = await Driver.findOne({ name: /hardik/i });
    if (hardik) {
      console.log('\n✅ Found Hardik:', hardik.name, '- ID:', hardik._id);
    } else {
      console.log('\n❌ Hardik not found in drivers');
    }

    // Check all rides
    const allRides = await Ride.find({}).populate('driver');
    console.log('\n🚗 Total Rides in Database:', allRides.length);
    
    if (allRides.length > 0) {
      console.log('\n📋 Current Rides:');
      allRides.forEach((ride, index) => {
        console.log(`${index + 1}. ${ride.from} → ${ride.to}`);
        console.log(`   Driver: ${ride.driver ? ride.driver.name : 'No driver (dummy ride)'}`);
        console.log(`   Date: ${ride.date}, Time: ${ride.time}`);
      });

      // Ask to delete dummy rides (rides without real driver)
      const dummyRides = allRides.filter(ride => !ride.driver);
      console.log(`\n🗑️  Found ${dummyRides.length} dummy rides (without real driver)`);
      
      if (dummyRides.length > 0) {
        await Ride.deleteMany({ driver: null });
        console.log('✅ Deleted all dummy rides');
      }
    }

    // Check rides by Hardik
    if (hardik) {
      const hardikRides = await Ride.find({ driver: hardik._id });
      console.log(`\n🚗 Hardik's Rides: ${hardikRides.length}`);
      if (hardikRides.length > 0) {
        hardikRides.forEach((ride, index) => {
          console.log(`${index + 1}. ${ride.from} → ${ride.to} (${ride.date})`);
        });
      } else {
        console.log('ℹ️  Hardik has not offered any rides yet.');
        console.log('💡 Hardik should login to driver dashboard and offer a ride!');
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

cleanupAndCheck();
