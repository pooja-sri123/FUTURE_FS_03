// config/db.js
// This file connects our backend to MongoDB database

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect to MongoDB using the URL from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`❌ MongoDB Error: ${error.message}`);
    process.exit(1); // Stop server if database fails
  }
};

module.exports = connectDB;