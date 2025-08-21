// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const questionRoutes = require("./routes/questionRoutes");  // 👈 add this
const interviewRoutes = require("./routes/interviewRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

// existing routes...
app.use("/api/analytics", analyticsRoutes);

app.use("/api/interview", interviewRoutes);


// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);   // 👈 add this

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
