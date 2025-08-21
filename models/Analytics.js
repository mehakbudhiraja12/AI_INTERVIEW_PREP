const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  topicWise: { type: Map, of: Number, default: {} },
  accuracy: { type: Number, default: 0 },
  improvement: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Analytics", analyticsSchema);
