import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { Box, Typography, Card, CardContent, Button, Grid } from "@mui/material";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    API.get("/quiz/list").then(res => setQuizzes(res.data)).catch(() => {});
  }, []);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Available Quizzes</Typography>
      <Grid container spacing={2}>
        {quizzes.map(q => (
          <Grid item xs={12} md={6} key={q._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{q.title}</Typography>
                <Typography variant="body2" gutterBottom>{q.description}</Typography>
                <Button component={Link} to={`/quiz/${q._id}`} variant="outlined">Take Quiz</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      {quizzes.length === 0 && <Typography mt={2}>No quizzes yet. Admin can create one at /admin</Typography>}
    </Box>
  );
}
