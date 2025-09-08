import React, { useState } from "react";
import API from "../services/api";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function AdminPanel() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [timeLimit, setTimeLimit] = useState(300);
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions([...questions, { text: "", options: [{ text: "" }, { text: "" }, { text: "" }, { text: "" }], correctIndex: 0 }]);
  };

  const submit = async () => {
    const payload = {
      title,
      description: desc,
      timeLimitSec: Number(timeLimit),
      questions: questions.map(q => ({
        text: q.text,
        options: q.options.map((opt, idx) => ({ text: opt.text, isCorrect: idx === q.correctIndex }))
      }))
    };
    try {
      await API.post("/quiz", payload);
      alert("Quiz created");
      setTitle(""); setDesc(""); setQuestions([]);
    } catch (err) {
      alert(err.response?.data?.message || "Create failed");
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Paper sx={{ p:3, width: 700 }}>
        <Typography variant="h5">Admin Panel - Create Quiz</Typography>
        <TextField fullWidth placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} sx={{ mt:1 }} />
        <TextField fullWidth multiline minRows={2} placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} sx={{ mt:1 }} />
        <TextField placeholder="Time limit (sec)" value={timeLimit} onChange={e=>setTimeLimit(e.target.value)} sx={{ mt:1 }} />
        <Button onClick={addQuestion} sx={{ mt:2 }}>Add Question</Button>
        {questions.map((q, qi) => (
          <Paper key={qi} sx={{ p:1, mt:1 }}>
            <TextField fullWidth placeholder="Question text" value={q.text} onChange={e => {
              const clone = [...questions]; clone[qi].text = e.target.value; setQuestions(clone);
            }} />
            {q.options.map((o, oi) => (
              <Box key={oi} sx={{ display: "flex", alignItems: "center", mt:1 }}>
                <TextField value={o.text} placeholder={`Option ${oi+1}`} onChange={e => {
                  const clone = [...questions]; clone[qi].options[oi].text = e.target.value; setQuestions(clone);
                }} sx={{ flex:1 }} />
                <label style={{ marginLeft: 8 }}>
                  <input type="radio" name={`correct-${qi}`} checked={q.correctIndex===oi} onChange={()=>{
                    const clone = [...questions]; clone[qi].correctIndex = oi; setQuestions(clone);
                  }} /> Correct
                </label>
              </Box>
            ))}
          </Paper>
        ))}
        <Button variant="contained" onClick={submit} sx={{ mt:2 }}>Create Quiz</Button>
      </Paper>
    </Box>
  );
}
