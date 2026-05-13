// controllers/contactController.js
// This handles what happens when the contact form is submitted
// 1. Receives the form data
// 2. Saves it to MongoDB database
// 3. Sends back a success or error response

const Contact = require('../models/Contact');

const submitContact = async (req, res) => {
  try {
    // Get form data sent from the frontend
    const { name, phone, email, enquiry, message } = req.body;

    // Check required fields are not empty
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      });
    }

    // Create a new contact entry in the database
    const newContact = await Contact.create({
      name,
      phone,
      email,
      enquiry,
      message
    });

    console.log('📩 New contact form submission:', newContact);

    // Send success response back to frontend
    res.status(201).json({
      success: true,
      message: 'Message received! We will get back to you within 24 hours.'
    });

  } catch (error) {
    console.log('❌ Contact form error:', error.message);

    // Send error response back to frontend
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    });
  }
};

// Get all contact submissions (for admin)
const getAllContacts = async (req, res) => {
  try {
    // Fetch all submissions from database, newest first
    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { submitContact, getAllContacts };