const Contact = require("../models/Contact");
const sendEmail = require("../services/emailService");

exports.submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = await Contact.create({ name, email, message });

    await sendEmail(
      process.env.EMAIL_USER,
      "New Contact Form Submission",
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    res.status(201).json({ success: true, data: newContact });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
