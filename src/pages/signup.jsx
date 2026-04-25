import {
  Container, TextField, Button, Box, Typography, Paper
} from "@mui/material";
import { FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("Minhaj");
  const [email, setEmail] = useState("admin@gmail.com");
  const [password, setPassword] = useState("123456");

  const handleSignup = () => {
    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Signup Successful");
    navigate("/");
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg,#667eea,#764ba2)" }}>
      <Container maxWidth="sm">
        <Paper sx={{ p: 5, borderRadius: 4, textAlign: "center" }}>
          <Typography variant="h4"><FaUser /> Signup</Typography>

          <TextField fullWidth label="Username" value={username} onChange={(e)=>setUsername(e.target.value)} sx={{mt:2}}/>
          <TextField fullWidth label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} sx={{mt:2}}/>
          <TextField fullWidth label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} sx={{mt:2}}/>

          <Button fullWidth variant="contained" sx={{mt:3}} onClick={handleSignup}>Signup</Button>

          <Typography sx={{mt:2,cursor:"pointer"}} onClick={()=>navigate("/")}>
            Go to Login
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}