const router = require("express").Router();
const auth = require("../middleware/authMiddleware");

const Answer = require("../models/Answer");
const Question = require("../models/Question");

router.get("/summary", auth, async (req, res) => {
  // join answers -> questions to get topic & difficulty
  const pipeline = [
    { $match: { user: require("mongoose").Types.ObjectId.createFromHexString(req.user.id) } },
    { $lookup: { from: "questions", localField: "question", foreignField: "_id", as: "q" } },
    { $unwind: "$q" },
    {
      $group: {
        _id: { topic: "$q.topic", difficulty: "$q.difficulty" },
        attempts: { $sum: 1 },
        avgScore: { $avg: "$score" }
      }
    },
    { $sort: { "_id.topic": 1, "_id.difficulty": 1 } }
  ];

  const byTopicDifficulty = await Answer.aggregate(pipeline);

  // overall trend (weekly)
  const weekly = await Answer.aggregate([
    { $match: { user: require("mongoose").Types.ObjectId.createFromHexString(req.user.id) } },
    {
      $group: {
        _id: { $dateToString: { format: "%G-%V", date: "$createdAt" } }, // ISO week
        avgScore: { $avg: "$score" },
        attempts: { $sum: 1 }
      }
    },
    { $sort: { "_id": 1 } }
  ]);

  res.json({ success: true, byTopicDifficulty, weekly });
});

module.exports = router;
