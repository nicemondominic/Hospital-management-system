const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) {
        console.error("DB SELECT ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }

      if (!results.length) {
        return res.status(401).json({ message: "User not found" });
      }

      const user = results[0];

      // 🔐 PASSWORD CHECK (SYNC = SAFE)
      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
      }


      // 🔐 CREATE TOKEN
      const token = jwt.sign(
        { id: user.id, role: user.role },
        "secretkey",
        { expiresIn: "1d" }
      );

      // ✅ SEND RESPONSE FIRST (IMPORTANT)
      res.json({
        message: "Login successful",
        token,
        role: user.role,
        user_id: user.id  
      });

      // Auto-create doctor profile if missing
if (user.role === "doctor") {
  db.query(
    "SELECT id FROM doctors WHERE user_id = ?",
    [user.id],
    (err, d) => {
      if (!d.length) {
        db.query(
          `INSERT INTO doctors 
           (user_id, specialization, department, fee, contact_number)
           VALUES (?, 'General', 'General', 0, 'Not set')`,
          [user.id]
        );
      }
    }
  );
}

// Auto-create patient profile if missing
if (user.role === "patient") {
  db.query(
    "SELECT id FROM patients WHERE user_id = ?",
    [user.id],
    (err, p) => {
      if (!p.length) {
        db.query(
          `INSERT INTO patients 
           (user_id, age, gender, contact_number, blood_group, disease, address)
           VALUES (?, 0, 'Unknown', 'Not set', 'N/A', 'N/A', 'Not set')`,
          [user.id]
        );
      }
    }
  );
}


      // 🔐 LOGIN HISTORY (NON-BLOCKING)
      try {
        const ip =
          req.headers["x-forwarded-for"]?.split(",")[0] ||
          req.socket.remoteAddress ||
          "127.0.0.1";

        db.query(
          "INSERT INTO login_history (user_id, role, ip_address) VALUES (?, ?, ?)",
          [user.id, user.role, ip],
          (err) => {
            if (err) {
              console.error("LOGIN HISTORY ERROR:", err.message);
            }
          }
        );
      } catch (e) {
        console.error("LOGIN HISTORY EXCEPTION:", e.message);
      }
    }
  );
});





/*router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({
      token,
      role: user.role
    });
  });
}); */

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, role],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "User registered successfully" });
    }
  );
});

module.exports = router;   
