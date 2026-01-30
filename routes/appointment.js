const express = require("express");
const router = express.Router();
const db = require("../db");

// BOOK APPOINTMENT
router.post("/book", (req, res) => {
  const { patient_id, doctor_id, date, time } = req.body;

  if (!patient_id || !doctor_id || !date || !time) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql = `
    INSERT INTO appointments 
    (patient_id, doctor_id, appointment_date, appointment_time, status)
    VALUES (?, ?, ?, ?, 'Pending')
  `;

  db.query(sql, [patient_id, doctor_id, date, time], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Appointment booked successfully" });
  });
});

// GET ALL APPOINTMENTS (ADMIN)
router.get("/", (req, res) => {
  const sql = `
    SELECT a.id, u1.name AS patient, u2.name AS doctor, a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN users u1 ON p.user_id = u1.id
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users u2 ON d.user_id = u2.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

module.exports = router;
