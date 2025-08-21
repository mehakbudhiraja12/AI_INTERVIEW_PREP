const { ALLOWED_TOPICS, ALLOWED_DIFFICULTIES } = require("../utils/constants");

module.exports = function validateTopic(req, res, next) {
  const { topic, difficulty } = req.body;
  if (!topic || !difficulty)
    return res.status(400).json({ success:false, message:"topic and difficulty are required" });

  if (!ALLOWED_TOPICS.includes(topic))
    return res.status(400).json({ success:false, message:"Out-of-scope topic. Technical topics only." });

  if (!ALLOWED_DIFFICULTIES.includes(difficulty))
    return res.status(400).json({ success:false, message:"Invalid difficulty" });

  next();
};
