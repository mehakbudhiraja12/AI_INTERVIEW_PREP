const router = require("express").Router();
const { body, validationResult } = require("express-validator");
const auth = require("../middleware/authMiddleware");
const validateTopic = require("../middleware/validateTopic");
const { generateQuestion, evaluateAnswer } = require("../services/aiService");
const Interview = require("../models/Interview");
const Question  = require("../models/Question");
const Answer    = require("../models/Answer");

/**
 * POST /api/interview/start
 * body: { topic, difficulty }
 * returns: { interview, question }
 */
router.post("/start", auth, validateTopic, async (req, res) => {
  const { topic, difficulty } = req.body;
  const interview = await Interview.create({ user: req.user.id, topic, difficulty });

  const text = await generateQuestion(topic, difficulty);
  const q = await Question.create({ interview: interview._id, text, topic, difficulty });

  res.json({ success: true, interview, question: q });
});

/**
 * POST /api/interview/:id/question
 * Generate another question for an active interview
 */
router.post("/:id/question", auth, async (req, res) => {
  const { id } = req.params;
  const interview = await Interview.findOne({ _id: id, user: req.user.id });
  if (!interview) return res.status(404).json({ success:false, message:"Interview not found" });
  if (interview.status !== "active") return res.status(400).json({ success:false, message:"Interview finished" });

  const text = await generateQuestion(interview.topic, interview.difficulty);
  const q = await Question.create({ interview: interview._id, text, topic: interview.topic, difficulty: interview.difficulty });
  res.json({ success: true, question: q });
});

/**
 * POST /api/interview/answer
 * body: { questionId, response }
 * evaluates and stores
 */
router.post("/answer",
  auth,
  body("questionId").isString(),
  body("response").isLength({ min: 2 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() });

    const { questionId, response } = req.body;
    const question = await Question.findById(questionId).populate("interview");
    if (!question || String(question.interview.user) !== req.user.id)
      return res.status(404).json({ success:false, message:"Question not found" });

    const { feedback, score } =
      await evaluateAnswer(question.text, response, question.topic, question.difficulty);

    const ans = await Answer.create({
      question: question._id,
      user: req.user.id,
      response,
      score,
      feedback
    });

    res.json({ success: true, answer: ans });
});

/**
 * POST /api/interview/:id/finish
 */
router.post("/:id/finish", auth, async (req, res) => {
  const { id } = req.params;
  const interview = await Interview.findOne({ _id: id, user: req.user.id });
  if (!interview) return res.status(404).json({ success:false, message:"Interview not found" });

  interview.status = "finished";
  interview.endedAt = new Date();
  await interview.save();
  res.json({ success: true, interview });
});

/**
 * GET /api/interview/history
 */
router.get("/history", auth, async (req, res) => {
  const items = await Interview.find({ user: req.user.id })
    .sort({ createdAt: -1 });
  res.json({ success: true, interviews: items });
});

/**
 * GET /api/interview/:id  (with questions & answers)
 */
router.get("/:id", auth, async (req, res) => {
  const { id } = req.params;
  const interview = await Interview.findOne({ _id: id, user: req.user.id });
  if (!interview) return res.status(404).json({ success:false, message:"Interview not found" });

  const questions = await Question.find({ interview: id }).sort({ createdAt: 1 });
  const answers = await Answer.find({ user: req.user.id, question: { $in: questions.map(q=>q._id) } });

  res.json({ success: true, interview, questions, answers });
});

module.exports = router;
