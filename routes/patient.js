const express = require("express");
const router = express.Router();
const db = require("../db");

// GET patient_id from user_id
router.get("/patient-id/:userId", (req, res) => {
  db.query(
    "SELECT id FROM patients WHERE user_id = ?",
    [req.params.userId],
    (err, result) => {
      if (err) return res.status(500).json(err);
      if (!result.length) return res.json({});
      res.json({ patient_id: result[0].id });
    }
  );
});

// GET patient profile
router.get("/profile/:patientId", (req, res) => {
  const sql = `
    SELECT 
      u.name,
      u.email,
      p.age,
      p.gender,
      p.contact_number,
      p.blood_group,
      p.disease,
      p.address
    FROM patients p
    JOIN users u ON p.user_id = u.id
    WHERE p.id = ?
  `;

  db.query(sql, [req.params.patientId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

// GET appointments for logged-in patient
router.get("/appointments/:patientId", (req, res) => {
  const sql = `
    SELECT 
      d.specialization AS doctor,
      a.appointment_date,
      a.appointment_time,
      a.status
    FROM appointments a
    JOIN doctors d ON a.doctor_id = d.id
    WHERE a.patient_id = ?
  `;

  db.query(sql, [req.params.patientId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// GET bills for logged-in patient
router.get("/bills/:patientId", (req, res) => {
  const sql = `
    SELECT 
      amount,
      payment_status,
      description
    FROM bills
    WHERE patient_id = ?
  `;

  db.query(sql, [req.params.patientId], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

module.exports = router;
