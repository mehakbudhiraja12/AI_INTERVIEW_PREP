const { Schema, model, Types } = require("mongoose");

const questionSchema = new Schema({
  interview: { type: Types.ObjectId, ref: "Interview", required: true },
  text: { type: String, required: true },
  topic: { type: String, required: true },
  difficulty: { type: String, required: true }
}, { timestamps: true });

module.exports = model("Question", questionSchema);
