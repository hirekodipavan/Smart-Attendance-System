const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// 🔐 Teacher Login
router.post("/teacher-login", (req, res) => {
  console.log("Teacher login request:", req.body);

  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    return res.json({ success: true, role: "teacher" });
  }

  res.json({ success: false });
});

// 👨‍🎓 Student Login
router.post("/student-login", async (req, res) => {
  console.log("Student login:", req.body);

  try {
    let { rollNo, password } = req.body;

    // 🔥 CLEAN INPUT (VERY IMPORTANT)
    rollNo = String(rollNo).trim();
    password = String(password).trim();

    const student = await Student.findOne({
      rollNo: rollNo,
      password: password,
    });

    if (student) {
      res.json({ success: true, student });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    console.log("Login Error:", err);
    res.status(500).json({ success: false });
  }
});

module.exports = router;