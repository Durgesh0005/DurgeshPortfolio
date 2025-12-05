// server.js

const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); // serve static files (HTML, CSS)

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'durgeshgaur201@gmail.com', // ✅ Your Gmail
    pass: 'trkxrmafdgybrmsi' // ✅ App password (not your Gmail password)
  }
});

// POST route for form submission
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: email,
    to: 'durgeshgaur201@gmail.com', // ✅ Receiver email (same or different)
    subject: `New message from portfolio by ${name}`,
    text: `From: ${name}\nEmail: ${email}\n\n${message}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('❌ Error sending email:', error);
      res.status(500).send('Email sending failed');
    } else {
      console.log('✅ Email sent:', info.response);
      res.redirect('/success.html');
    }
  });
});

// Success route
app.get('/success.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'success.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
