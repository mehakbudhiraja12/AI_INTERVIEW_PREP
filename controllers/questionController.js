const Question = require("../models/Question");

exports.addQuestion = async (req, res) => {
  try {
    console.log("Incoming body:", req.body);

    const { text, interview } = req.body;

    if (!text || !interview) {
      return res.status(400).json({ error: "Both text and interview are required" });
    }

    const question = new Question({ text, interview });
    await question.save();

    res.status(201).json({
      message: "Question added successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 👇 New function
exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find();
    res.status(200).json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
