// server.js
// Main file that starts the backend server

const express  = require('express');
const cors     = require('cors');
const dotenv   = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB database
connectDB();

const app = express();

// MIDDLEWARE
app.use(cors());             // Allow frontend to talk to backend
app.use(express.json());     // Read JSON data from requests

// ROUTES
const contactRoutes = require('./routes/contactRoutes');
app.use('/api/contact', contactRoutes);

// TEST ROUTE
app.get('/', (req, res) => {
  res.json({ message: '✅ Arōma Café Backend is running!' });
});

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});