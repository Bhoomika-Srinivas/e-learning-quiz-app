import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useParams } from "react-router-dom";
import { Box, Typography, Paper } from "@mui/material";

export default function ResultPage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    API.get(`/quiz/result/${id}`).then(res => setResult(res.data)).catch(() => {});
  }, [id]);

  if (!result) return <div>Loading result...</div>;

  return (
    <Box>
      <Paper sx={{ p:2 }}>
        <Typography variant="h5">Result for {result.quiz.title}</Typography>
        <Typography>Score: {result.score} / {result.total}</Typography>
        <Typography>Taken at: {new Date(result.takenAt).toLocaleString()}</Typography>
      </Paper>
    </Box>
  );
}
