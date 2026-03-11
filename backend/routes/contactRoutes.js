const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// POST /api/contact
router.post("/contact", async (req, res) => {

  // Get data from request body
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  try {

    // Create new contact document
    const newContact = new Contact({
      name,
      email,
      message
    });

    // Save to MongoDB
    await newContact.save();

    // Success response
    res.status(201).json({
      message: "Message saved successfully"
    });

  } catch (error) {
    console.log(error);

    // Server error response
    res.status(500).json({
      message: "Server error"
    });
  }

});

module.exports = router;