const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();   // 👈 ADD THIS

const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Atlas Connected ✅"))
  .catch(err => console.log("DB error:", err));

app.use("/api/auth", authRoutes);

app.listen(3002, () => {
  console.log("Server running on port 3002");
});
