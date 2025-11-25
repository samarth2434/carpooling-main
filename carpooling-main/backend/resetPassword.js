import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Driver from './src/models/driver.model.js';
import User from './src/models/user.model.js';
import readline from 'readline';

dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Ask for user type
    console.log('Select account type:');
    console.log('1. Driver');
    console.log('2. User');
    const type = await question('\nEnter choice (1 or 2): ');

    const Model = type === '1' ? Driver : User;
    const accountType = type === '1' ? 'Driver' : 'User';

    // Ask for email
    const email = await question(`\nEnter ${accountType} email: `);

    // Find account
    const account = await Model.findOne({ email: email.trim() });
    
    if (!account) {
      console.log(`\n❌ ${accountType} not found with email: ${email}`);
      process.exit(1);
    }

    console.log(`\n✅ Found ${accountType}: ${account.name}`);

    // Ask for new password
    const newPassword = await question('\nEnter new password (min 6 characters): ');

    if (newPassword.length < 6) {
      console.log('\n❌ Password must be at least 6 characters');
      process.exit(1);
    }

    // Update password
    account.password = newPassword;
    await account.save();

    console.log('\n✅ Password reset successful!');
    console.log(`\n📧 Email: ${email}`);
    console.log(`🔑 New Password: ${newPassword}`);
    console.log(`\nYou can now login with these credentials.`);

    rl.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    rl.close();
    process.exit(1);
  }
}

resetPassword();
