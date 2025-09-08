import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import Quiz from "./models/Quiz.js";

dotenv.config();
const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/quizapp";

const quizzes = [
  {
    title: "Java Basics",
    description: "Fundamentals of Java programming",
    timeLimitSec: 300,
    questions: [
      { text: "Which of these is not a Java primitive?", options: [{text:"int"},{text:"String",isCorrect:true},{text:"double"},{text:"boolean"}] },
      { text: "What does JVM stand for?", options: [{text:"Java Variable Machine"},{text:"Java Virtual Machine",isCorrect:true},{text:"Just Virtual Machine"},{text:"Java Verified Machine"}] }
    ]
  },
  {
    title: "Python Basics",
    description: "Core Python knowledge",
    timeLimitSec: 300,
    questions: [
      { text: "What is the output of print(2**3)?", options: [{text:"6"},{text:"8",isCorrect:true},{text:"9"},{text:"Error"}] },
      { text: "Which keyword is used for function in Python?", options: [{text:"func"},{text:"define"},{text:"def",isCorrect:true},{text:"function"}] }
    ]
  },
  {
    title: "General Knowledge",
    description: "Simple GK questions",
    timeLimitSec: 180,
    questions: [
      { text: "Who wrote 'Hamlet'?", options: [{text:"Charles Dickens"},{text:"William Shakespeare",isCorrect:true},{text:"Mark Twain"},{text:"Leo Tolstoy"}] },
      { text: "What is the capital of France?", options: [{text:"Paris",isCorrect:true},{text:"London"},{text:"Rome"},{text:"Berlin"}] }
    ]
  }
];

async function seed() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log("Connected to MongoDB for seeding");
  // create admin
  const adminEmail = "admin@example.com";
  const existing = await User.findOne({ email: adminEmail });
  if (!existing) {
    const hashed = await bcrypt.hash("adminpass", 10);
    const admin = new User({ username: "admin", email: adminEmail, password: hashed, role: "admin" });
    await admin.save();
    console.log("Admin user created (admin@example.com / adminpass)");
  } else {
    console.log("Admin already exists");
  }
  // create sample quizzes
  await Quiz.deleteMany({});
  for (const q of quizzes) {
    const quiz = new Quiz(q);
    await quiz.save();
    console.log("Created quiz:", quiz.title);
  }
  console.log("Seeding complete");
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
