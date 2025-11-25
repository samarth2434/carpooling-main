import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/user.model.js';

dotenv.config();

async function createTestUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if test user exists
    const existingUser = await User.findOne({ email: 'test@ridetogether.com' });
    
    if (existingUser) {
      console.log('ℹ️  Test user already exists');
      console.log('📧 Email: test@ridetogether.com');
      console.log('🔑 Password: test123');
      process.exit(0);
    }

    // Create test user
    const testUser = await User.create({
      name: 'Test User',
      email: 'test@ridetogether.com',
      password: 'test123'
    });

    console.log('✅ Test user created successfully!');
    console.log('📧 Email: test@ridetogether.com');
    console.log('🔑 Password: test123');
    console.log('\nYou can now login with these credentials.');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

createTestUser();
