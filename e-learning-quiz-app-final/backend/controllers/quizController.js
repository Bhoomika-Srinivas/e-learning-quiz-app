import Quiz from "../models/Quiz.js";
import Result from "../models/Result.js";

// Create quiz (admin)
export const createQuiz = async (req, res) => {
  try {
    const data = req.body;
    const quiz = new Quiz({ ...data, createdBy: req.user._id });
    await quiz.save();
    res.status(201).json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const listQuizzes = async (req, res) => {
  const quizzes = await Quiz.find().select("title description timeLimitSec").lean();
  res.json(quizzes);
};

export const getQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).lean();
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });
  // Do not send isCorrect flags to client
  quiz.questions = quiz.questions.map(q => ({
    _id: q._id,
    text: q.text,
    options: q.options.map(o => ({ text: o.text }))
  }));
  res.json(quiz);
};

export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body;
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    let score = 0;
    for (let i = 0; i < answers.length; i++) {
      const q = quiz.questions.id(answers[i].questionId);
      if (!q) continue;
      if (q.options[answers[i].selectedIndex]?.isCorrect) score++;
    }
    const result = new Result({
      user: req.user._id,
      quiz: quiz._id,
      score,
      total: quiz.questions.length,
      answers
    });
    await result.save();
    res.json({ score, total: quiz.questions.length, resultId: result._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getResultsForUser = async (req, res) => {
  const results = await Result.find({ user: req.user._id }).populate("quiz", "title");
  res.json(results);
};

export const getResult = async (req, res) => {
  const result = await Result.findById(req.params.id).populate("quiz", "title");
  if (!result) return res.status(404).json({ message: "Result not found" });
  res.json(result);
};
