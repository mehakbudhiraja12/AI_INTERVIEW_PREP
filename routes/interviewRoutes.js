// routes/interviewRoutes.js
const express = require("express");
const { startInterview, answerInterview } = require("../controllers/interviewController");

const router = express.Router();

router.post("/start", startInterview);   // ✅ must be a function
router.post("/answer", answerInterview); // ✅ must be a function

module.exports = router;
