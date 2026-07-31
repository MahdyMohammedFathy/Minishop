const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./src/models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mini-ecommerce');
    console.log('Connected to DB');

    const email = 'mahdy.mohamed.fci@gmail.com';
    const password = 'Mahdy12345678';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      process.exit();
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin user
    const adminUser = await User.create({
      name: 'Super Admin',
      email: email,
      password: hashedPassword,
      isEmailVerified: true, // Bypass OTP requirement
      role: 'admin'
    });

    console.log(`Admin user created successfully! Email: ${adminUser.email}`);
    process.exit();
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();
