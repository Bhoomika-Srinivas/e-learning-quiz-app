import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" },
  score: Number,
  total: Number,
  answers: [{ questionId: mongoose.Schema.Types.ObjectId, selectedIndex: Number }],
  takenAt: { type: Date, default: Date.now }
});

export default mongoose.model("Result", resultSchema);
