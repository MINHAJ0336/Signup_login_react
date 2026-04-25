import {
  Container, TextField, Button, Box, Typography, Paper
} from "@mui/material";
import { FaSignInAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && email === user.email && password === user.password) {
      navigate("/item");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg,#667eea,#764ba2)" }}>
      <Container maxWidth="sm">
        <Paper sx={{ p: 5, borderRadius: 4, textAlign: "center" }}>
          <Typography variant="h4"><FaSignInAlt /> Login</Typography>

          <TextField fullWidth label="Email" sx={{mt:2}} onChange={(e)=>setEmail(e.target.value)} />
          <TextField fullWidth label="Password" type="password" sx={{mt:2}} onChange={(e)=>setPassword(e.target.value)} />

          <Button fullWidth variant="contained" sx={{mt:3}} onClick={handleLogin}>Login</Button>

          <Typography sx={{mt:2,cursor:"pointer"}} onClick={()=>navigate("/signup")}>
            Go to Signup
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}