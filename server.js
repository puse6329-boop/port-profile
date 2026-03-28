const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Priyalaxmi@2008",
  database: "portfolio"
});

db.connect(err => {
  if (err) {
    console.log("❌ Database connection error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// 🚀 Route
app.post("/send", (req, res) => {
  console.log("📩 Request received:", req.body);

  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err) => {
    if (err) {
      console.log("❌ DB ERROR:", err);
      return res.status(500).send("Database Error");
    }

    console.log("✅ Data saved");

    // 🔥 STRONG EMAIL CONFIG (FIXED)
    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: "puse6329@gmail.com",
        pass: "bkwa nrwt hyou naew"
      }
    });

    let mailOptions = {
      from: `"Portfolio Contact" <puse6329@gmail.com>`,
      to: "puse6329@gmail.com",
      subject: "New Contact Message",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    console.log("📧 Sending email...");

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log("❌ EMAIL ERROR:", error);
        return res.status(500).send("Email Failed");
      }

      console.log("✅ EMAIL SENT:", info.response);
      res.send("Message Sent & Saved ✅");
    });
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});