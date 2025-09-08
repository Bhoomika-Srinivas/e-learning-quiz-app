import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { username, email, password });
      alert("Registered. Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={6}>
      <Paper elevation={6} sx={{ p:4, width: 420 }}>
        <Typography variant="h5" gutterBottom>Register</Typography>
        <form onSubmit={submit}>
          <TextField label="Username" value={username} onChange={e=>setUsername(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} fullWidth margin="normal" required />
          <Button variant="contained" type="submit" fullWidth sx={{ mt:2 }}>Register</Button>
        </form>
      </Paper>
    </Box>
  );
}
