import express from "express";
import {
  createQuiz, listQuizzes, getQuiz, submitQuiz,
  getResultsForUser, getResult
} from "../controllers/quizController.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/list", listQuizzes);
router.get("/:id", authMiddleware, getQuiz);
router.post("/submit", authMiddleware, submitQuiz);
router.get("/results", authMiddleware, getResultsForUser);
router.get("/result/:id", authMiddleware, getResult);
router.post("/", authMiddleware, adminOnly, createQuiz);

export default router;
