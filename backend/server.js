const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes"); // ✅ MUST BE HERE

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/attendanceDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/students", studentRoutes);
app.use("/auth", authRoutes);   // ✅ MUST BE HERE

app.listen(5000, () => {
  console.log("Server running on port 5000");
});