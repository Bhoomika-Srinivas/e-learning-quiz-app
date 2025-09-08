import React, { useEffect, useState, useRef } from "react";
import API from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Paper } from "@mui/material";

export default function QuizPage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/quiz/${id}`).then(res => {
      setQuiz(res.data);
      setAnswers(res.data.questions.map(q => ({ questionId: q._id, selectedIndex: null })));
      setTimeLeft(res.data.timeLimitSec || 300);
    }).catch(() => {});
  }, [id]);

  useEffect(() => {
    if (timeLeft <= 0) {
      // auto submit
      handleSubmit();
      return;
    }
    timerRef.current = setInterval(() => setTimeLeft(t => t-1), 1000);
    return () => clearInterval(timerRef.current);
  }, [timeLeft]);

  const select = (qi, idx) => {
    const copy = [...answers]; copy[qi].selectedIndex = idx; setAnswers(copy);
  };

  const handleSubmit = async () => {
    try {
      const res = await API.post("/quiz/submit", { quizId: id, answers });
      alert(`You scored ${res.data.score} / ${res.data.total}`);
      navigate(`/result/${res.data.resultId}`);
    } catch (err) {
      alert(err.response?.data?.message || "Submit failed");
    }
  };

  if (!quiz) return <div>Loading...</div>;
  return (
    <Box>
      <Typography variant="h4">{quiz.title}</Typography>
      <Typography variant="subtitle1">Time left: {timeLeft}s</Typography>
      {quiz.questions.map((q, qi) => (
        <Paper key={q._id} sx={{ p:2, mt:2 }}>
          <Typography>{q.text}</Typography>
          {q.options.map((opt, oi) => (
            <Box key={oi} sx={{ mt:1 }}>
              <label>
                <input type="radio" name={`q-${qi}`} onChange={()=>select(qi, oi)} checked={answers[qi]?.selectedIndex===oi} />
                {opt.text}
              </label>
            </Box>
          ))}
        </Paper>
      ))}
      <Button variant="contained" onClick={handleSubmit} sx={{ mt:2 }}>Submit</Button>
    </Box>
  );
}
