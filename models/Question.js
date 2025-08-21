// models/Question.js
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  interview: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Question", questionSchema);
