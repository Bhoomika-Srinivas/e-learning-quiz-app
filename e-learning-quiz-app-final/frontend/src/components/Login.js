import React, { useState } from "react";
import API, { setAuthToken } from "../services/api";
import { useNavigate } from "react-router-dom";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      const { token } = res.data;
      localStorage.setItem("token", token);
      setAuthToken(token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={6}>
      <Paper elevation={6} sx={{ p:4, width: 380 }}>
        <Typography variant="h5" gutterBottom>Login</Typography>
        <form onSubmit={submit}>
          <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} fullWidth margin="normal" required />
          <TextField label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} fullWidth margin="normal" required />
          <Button variant="contained" type="submit" fullWidth sx={{ mt:2 }}>Login</Button>
        </form>
      </Paper>
    </Box>
  );
}
