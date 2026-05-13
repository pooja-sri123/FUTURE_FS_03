// models/Contact.js
// This defines what a contact form submission looks like in the database
// Every time someone fills the form, one of these gets saved

const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,    // must be filled
    trim: true         // removes extra spaces
  },

  phone: {
    type: String,
    trim: true
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true    // saves email in lowercase always
  },

  enquiry: {
    type: String,
    default: 'General Enquiry'
  },

  message: {
    type: String,
    required: true,
    trim: true
  },

  // Automatically saves the date & time of submission
  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model('Contact', contactSchema);