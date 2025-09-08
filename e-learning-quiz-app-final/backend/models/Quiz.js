import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: String,
  isCorrect: { type: Boolean, default: false }
});

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [optionSchema]
});

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  timeLimitSec: { type: Number, default: 300 },
  questions: [questionSchema],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Quiz", quizSchema);
