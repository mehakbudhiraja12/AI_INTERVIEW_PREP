// controllers/interviewController.js

// Start interview
const startInterview = async (req, res) => {
  res.status(200).json({ message: "Interview started" });
};

// Answer interview
const answerInterview = async (req, res) => {
  try {
    const { questionId, answer } = req.body;

    if (!questionId || !answer) {
      return res.status(400).json({ error: "Both questionId and answer are required" });
    }

    res.status(201).json({
      message: "Answer submitted successfully",
      response: {
        questionId,
        answer,
        submittedAt: new Date(),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Export them
module.exports = { startInterview, answerInterview };
