const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes"); // ✅ MUST BE HERE

const app = express();

app.use(cors());
app.use(express.json());

require("dotenv").config();
console.log("Mongo URI:", process.env.MONGO_URI);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/students", studentRoutes);
app.use("/auth", authRoutes); // ✅ MUST BE HERE

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
