const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Priyalaxmi@2008", // 👉 put your MySQL password if any
  database: "portfolio"
});

db.connect(err => {
  if (err) {
    console.log("❌ Database error:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// ✅ Email Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "puse6329@gmail.com",
    pass: "bkwa nrwt hyou naew" // ✅ your app password
  }
});

// ✅ Route
app.post("/contact", (req, res) => {
  console.log("📩 Request received:", req.body);

  const { name, email, message } = req.body;

  // ✅ Save to DB FIRST
  db.query(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
    async (err, result) => {
      if (err) {
        console.log("❌ DB Error:", err);
        return res.send("Database error ❌");
      }

      console.log("✅ Data inserted");

      try {
        // ✅ Then send email
        await transporter.sendMail({
          from: "puse6329@gmail.com",
          to: "puse6329@gmail.com",
          subject: "New Message",
          text:
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        });

        console.log("📧 Email sent");

        res.send("Message sent successfully 🚀");
      } catch (err) {
        console.log("❌ Mail Error:", err);
        res.send("Email error ❌");
      }
    }
  );
});

// ✅ Server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});