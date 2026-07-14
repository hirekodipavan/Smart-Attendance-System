const mongoose = require("mongoose");

// 🔥 SUBJECT SCHEMA
const SubjectSchema =
  new mongoose.Schema({
    totalClasses: {
      type: Number,
      default: 0,
    },

    present: {
      type: Number,
      default: 0,
    },

    markedToday: {
      type: Boolean,
      default: false,
    },

    attendance: [
      {
        // 📅 DATE
        date: String,

        // ✅ present / absent
        status: String,
      },
    ],
  });

// 👨‍🎓 STUDENT SCHEMA
const StudentSchema =
  new mongoose.Schema({
    name: {
      type: String,
      required: true,
    },

    rollNo: {
      type: Number,
      unique: true,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    // 🔥 SUBJECT-WISE ATTENDANCE
    subjects: {
      AI: {
        type: SubjectSchema,
        default: () => ({}),
      },

      WCMS: {
        type: SubjectSchema,
        default: () => ({}),
      },

      PHP: {
        type: SubjectSchema,
        default: () => ({}),
      },

      MAD: {
        type: SubjectSchema,
        default: () => ({}),
      },
    },
  });

module.exports = mongoose.model(
  "Student",
  StudentSchema
);