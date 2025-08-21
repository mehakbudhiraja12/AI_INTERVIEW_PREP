const { Schema, model, Types } = require("mongoose");

const answerSchema = new Schema({
  question: { type: Types.ObjectId, ref: "Question", required: true },
  user: { type: Types.ObjectId, ref: "User", required: true },
  response: { type: String, required: true },
  score: { type: Number, min: 0, max: 100 },       // optional
  feedback: { type: String }                        // optional
}, { timestamps: true });

module.exports = model("Answer", answerSchema);
