require("dotenv").config(); // ✅ MUST BE FIRST

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

/* =======================
   ✅ DEBUG ENV
======================= */
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS);
console.log("DB USER:", process.env.DB_USER);
console.log("DB PASS:", process.env.DB_PASS);

/* =======================
   ✅ MySQL CONNECTION
======================= */
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "Priyalaxmi@2008",
  database: process.env.DB_NAME || "portfolio"
});

db.connect(err => {
  if (err) {
    console.log("❌ Database connection error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

/* =======================
   🚀 ROUTE (UPDATED)
======================= */
app.post("/send", async (req, res) => {

  console.log("📩 Request received:", req.body);

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).send("All fields required");
  }

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], async (err) => {

    if (err) {
      console.log("❌ DB ERROR:", err);
      return res.status(500).send("Database Error");
    }

    console.log("✅ Data saved");

    try {
      /* =======================
         📧 EMAIL CONFIG
      ======================= */
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: "New Contact Message",
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
      };

      console.log("📧 Sending email...");

      const info = await transporter.sendMail(mailOptions);

      console.log("✅ EMAIL SENT:", info.response);

      res.send("Message Sent & Saved ✅");

    } catch (error) {
      console.log("❌ EMAIL ERROR:", error);
      res.status(500).send("Email Failed ❌");
    }
  });
});

/* =======================
   ✅ SERVER START
======================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🚀 Server running on port " + PORT);
});