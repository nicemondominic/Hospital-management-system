const express = require("express");
const router = express.Router();
const db = require("../db");

console.log("Doctor routes loaded");

// SHOW ALL APPOINTMENTS FOR DOCTORS
router.get("/appointments", (req, res) => {
  const sql = `
    SELECT 
      a.id,
      u.name AS patient,
      d.specialization AS doctor,
      a.appointment_date,
      a.appointment_time,
      a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN users u ON p.user_id = u.id
    JOIN doctors d ON a.doctor_id = d.id
    ORDER BY a.appointment_date, a.appointment_time
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    res.json(results);
  });
});

module.exports = router;
