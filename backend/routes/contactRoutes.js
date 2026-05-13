// routes/contactRoutes.js
// This defines the API endpoints (URLs) for the contact form
//
// POST /api/contact     → submit contact form (frontend sends data here)
// GET  /api/contact     → get all submissions (admin use)

const express = require('express');
const router  = express.Router();

const {
  submitContact,
  getAllContacts
} = require('../controllers/contactController');

// POST → saves form data to database
// Called by: fetch('http://localhost:5000/api/contact') in script.js
router.post('/', submitContact);

// GET → returns all form submissions
// Open in browser: http://localhost:5000/api/contact
router.get('/', getAllContacts);

module.exports = router;