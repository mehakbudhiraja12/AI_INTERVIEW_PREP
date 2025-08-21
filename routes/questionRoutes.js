const express = require("express");
const { addQuestion, getQuestions } = require("../controllers/questionController");

const router = express.Router();

// Add a question
router.post("/add", addQuestion);

// Get all questions
router.get("/", getQuestions);

module.exports = router;
