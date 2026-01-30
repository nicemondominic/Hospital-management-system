const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");


const PASSWORD_HASH =
  "$2a$10$R3254HRvtP14/5eLrlIaIeuZQ74hLiG.Q67NJ0IeBOt9WxwpGlBhC"; // kali@123

// GET LOGIN HISTORY
router.get("/login-history", (req, res) => {
  const sql = `
    SELECT 
      lh.id,
      u.name,
      lh.role,
      lh.ip_address,
      lh.login_time
    FROM login_history lh
    JOIN users u ON lh.user_id = u.id
    ORDER BY lh.login_time DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


router.get("/doctors", (req, res) => {
  const sql = `
    SELECT d.id, u.name, d.specialization, d.department, d.fee, d.contact_number
    FROM doctors d
    JOIN users u ON d.user_id = u.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


router.post("/add-doctor", async (req, res) => {
  const {
    name,
    email,
    password,
    specialization,
    department,
    fee,
    contact_number
  } = req.body;

  if (!password || password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  try {
    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // 1️⃣ Insert into users
    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'doctor')",
      [name, email, hashedPassword],
      (err, userResult) => {
        if (err) return res.status(500).json(err);

        // 2️⃣ Insert into doctors
        db.query(
          `INSERT INTO doctors
           (user_id, specialization, department, fee, contact_number)
           VALUES (?, ?, ?, ?, ?)`,
          [
            userResult.insertId,
            specialization,
            department,
            fee,
            contact_number
          ],
          (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Doctor created successfully" });
          }
        );
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Password hashing failed" });
  }
});


/*router.post("/add-doctor", (req, res) => {
  const { name, email, specialization, department, fee, contact_number } = req.body;

  

  // 1️⃣ Insert into users
  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'doctor')",
    [name, email, PASSWORD_HASH],
    (err, userResult) => {
      if (err) return res.status(500).json(err);

      // 2️⃣ Insert into doctors
      db.query(
        "INSERT INTO doctors (user_id, specialization, department, fee, contact_number) VALUES (?, ?, ?, ?, ?)",
        [userResult.insertId, specialization, department, fee, contact_number],
        (err) => {
          if (err) return res.status(500).json(err);
          res.json({ message: "Doctor added successfully" });
        }
      );
    }
  );
}); */

router.put("/update-doctor/:id", (req, res) => {
  const { specialization, department, fee, contact_number } = req.body;

  db.query(
    "UPDATE doctors SET specialization=?, department=?, fee=?, contact_number=? WHERE id=?",
    [specialization, department, fee, contact_number, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Doctor updated successfully" });
    }
  );
});

// GET APPOINTMENTS FOR A SPECIFIC DOCTOR ONLY
router.get("/appointments/:doctorId", (req, res) => {
  const doctorId = req.params.doctorId;

  const sql = `
    SELECT 
      a.id,
      u.name AS patient,
      a.appointment_date,
      a.appointment_time,
      a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN users u ON p.user_id = u.id
    WHERE a.doctor_id = ?
    ORDER BY a.appointment_date, a.appointment_time
  `;

  db.query(sql, [doctorId], (err, results) => {
    if (err) {
      console.error("Doctor appointments error:", err);
      return res.status(500).json(err);
    }
    res.json(results);
  });
});


router.get("/patients", (req, res) => {
  const sql = `
    SELECT
      p.id,
      u.name,
      p.age,
      p.gender,
      p.contact_number,
      p.blood_group,
      p.disease,
      p.address
    FROM patients p
    JOIN users u ON p.user_id = u.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


router.post("/add-patient", (req, res) => {
  const {
    name,
    email,
    password,
    age,
    gender,
    contact_number,
    blood_group,
    disease,
    address
  } = req.body;

  if (!password || password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters"
    });
  }

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      console.error("Hash error:", err);
      return res.status(500).json({ message: "Password hashing failed" });
    }

    // 1️⃣ Insert into users table
    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'patient')",
      [name, email, hashedPassword],
      (err, userResult) => {
        if (err) {
          console.error(err);
          return res.status(500).json({
            message: "Email already exists or database error"
          });
        }

        // 2️⃣ Insert into patients table
        db.query(
          `INSERT INTO patients 
           (user_id, age, gender, contact_number, blood_group, disease, address)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            userResult.insertId,
            age,
            gender,
            contact_number,
            blood_group,
            disease,
            address
          ],
          (err) => {
            if (err) {
              console.error(err);
              return res.status(500).json({ message: "Patient creation failed" });
            }

            res.json({ message: "Patient created successfully" });
          }
        );
      }
    );
  });
});

router.put("/update-patient/:id", (req, res) => {
  const { age, gender, contact_number, blood_group, disease, address } = req.body;
  db.query(
    `UPDATE patients SET age=?, gender=?, contact_number=?, blood_group=?, disease=?, address=? WHERE id = ?`,
    [age, gender, contact_number, blood_group, disease, address, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Patient updated" });
    }
  );
});


router.get("/appointments", (req, res) => {
  const sql = `
    SELECT 
      a.id,
      up.name AS patient,
      ud.name AS doctor,
      a.appointment_date,
      a.appointment_time,
      a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.id
    JOIN users up ON p.user_id = up.id
    JOIN doctors d ON a.doctor_id = d.id
    JOIN users ud ON d.user_id = ud.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.post("/add-appointment", (req, res) => {
  const { patient_id, doctor_id, date, time } = req.body;

  db.query(
    `INSERT INTO appointments
     (patient_id, doctor_id, appointment_date, appointment_time, status)
     VALUES (?, ?, ?, ?, 'Pending')`,
    [patient_id, doctor_id, date, time],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Appointment added successfully" });
    }
  );
});

router.put("/update-appointment/:id", (req, res) => {
  const { doctor_id, appointment_date, appointment_time, status } = req.body;

  db.query(
    `UPDATE appointments
     SET doctor_id=?, appointment_date=?, appointment_time=?, status=?
     WHERE id=?`,
    [doctor_id, appointment_date, appointment_time, status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Appointment updated" });
    }
  );
});


router.get("/bills", (req, res) => {
  const sql = `
    SELECT 
      b.id,
      u.name AS patient,
      b.amount,
      b.payment_status,
      b.description
    FROM bills b
    JOIN patients p ON b.patient_id = p.id
    JOIN users u ON p.user_id = u.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/bill/:id", (req, res) => {
  const sql = `
    SELECT 
      b.id,
      b.amount,
      b.payment_status,
      b.description,
      u.name AS patient_name,
      p.contact_number
    FROM bills b
    JOIN patients p ON b.patient_id = p.id
    JOIN users u ON p.user_id = u.id
    WHERE b.id = ?
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (!results.length) {
      return res.status(404).json({ message: "Bill not found" });
    }
    res.json(results[0]);
  });
});


router.post("/add-bill", (req, res) => {
  const { patient_id, amount, payment_status, description } = req.body;

  db.query(
    "INSERT INTO bills (patient_id, amount, payment_status, description) VALUES (?, ?, ?, ?)",
    [patient_id, amount, payment_status, description],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Bill added successfully" });
    }
  );
});

router.put("/update-bill/:id", (req, res) => {
  const { amount, payment_status, description } = req.body;

  const sql = `
    UPDATE bills
    SET amount = ?, payment_status = ?, description = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [amount, payment_status, description, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Bill updated successfully" });
    }
  );
});





module.exports = router;
