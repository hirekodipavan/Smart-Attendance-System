const express = require("express");

const router = express.Router();

const Student = require("../models/Student");

// ✅ GET ALL STUDENTS
router.get("/", async (req, res) => {
  try {
    const students =
      await Student.find();

    res.json(students);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error:
        "Error fetching students",
    });
  }
});

// ✅ ADD STUDENT
router.post("/", async (req, res) => {
  try {
    let {
      name,
      rollNo,
      password,
    } = req.body;

    rollNo = Number(rollNo);

    const existing =
      await Student.findOne({
        rollNo,
      });

    if (existing) {
      return res.status(400).json({
        message:
          "Student already exists",
      });
    }

    const student =
      new Student({
        name,
        rollNo,
        password,
      });

    await student.save();

    res.json({
      success: true,
      student,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error:
        "Failed to add student",
    });
  }
});

// ✅ ADD ATTENDANCE
router.post(
  "/add-date",
  async (req, res) => {
    try {
      const {
        date,
        subject,
      } = req.body;

      // ✅ EXTRA CLASS ALLOWED
      await Student.updateMany(
        {},
        {
          $inc: {
            [`subjects.${subject}.totalClasses`]:
              1,
          },

          $set: {
            [`subjects.${subject}.markedToday`]:
              false,
          },

          $push: {
            [`subjects.${subject}.attendance`]:
              {
                date,
                status:
                  "absent",
              },
          },
        }
      );

      res.json({
        message:
          "Attendance added",
      });
    } catch (err) {
      console.log(err);

      res.status(500).json({
        error:
          "Error adding attendance",
      });
    }
  }
);

// ✅ MARK PRESENT
router.post(
  "/mark-present/:id",
  async (req, res) => {
    try {
      const {
        subject,
      } = req.body;

      const student =
        await Student.findById(
          req.params.id
        );

      const subjectData =
        student.subjects[
          subject
        ];

      // ❌ ALREADY MARKED
      if (
        subjectData.markedToday
      ) {
        return res.json({
          message:
            "Already marked",
        });
      }

      const lastIndex =
        subjectData.attendance
          .length - 1;

      // ✅ MARK PRESENT
      if (lastIndex >= 0) {
        subjectData.attendance[
          lastIndex
        ].status = "present";
      }

      subjectData.present += 1;

      subjectData.markedToday = true;

      await student.save();

      res.json({
        message:
          "Marked present",
      });
    } catch (err) {
      console.log(err);

      res.status(500).json({
        error:
          "Error marking present",
      });
    }
  }
);

// ❌ DELETE STUDENT
router.delete(
  "/:id",
  async (req, res) => {
    try {
      await Student.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Student deleted",
      });
    } catch (err) {
      console.log(err);

      res.status(500).json({
        error:
          "Delete failed",
      });
    }
  }
);

module.exports = router;