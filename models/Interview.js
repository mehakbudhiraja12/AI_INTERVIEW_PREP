const { Schema, model, Types } = require("mongoose");

const interviewSchema = new Schema({
  user: { type: Types.ObjectId, ref: "User", required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, required: true },
  status: { type: String, enum: ["active","finished"], default: "active" },
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date }
}, { timestamps: true });

module.exports = model("Interview", interviewSchema);
