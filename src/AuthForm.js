import React, { useState } from "react";
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import {
  TextField,
  Button,
  Card,
  CardContent,
  CardHeader,
  Alert,
  Stack
} from "@mui/material";

function AuthForm({ onLogin }) {
  const [name, setName] = useState(""); // new field for name
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleAuth = async () => {
    setError("");
    setMessage("");
    try {
      if (isSignup) {
        // Signup flow
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, {
          displayName: name
        });
        setMessage("✅ Signup successful!");
      } else {
        // Login flow
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("✅ Login successful!");
      }
      if (onLogin) onLogin(); // switch to QuestionForm after success
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Card sx={{ maxWidth: 400, margin: "30px auto", padding: 2 }}>
      <CardHeader
        title={isSignup ? "Create Account" : "Welcome Back"}
        subheader={isSignup ? "Signup to get started" : "Login to continue"}
        sx={{ textAlign: "center" }}
      />
      <CardContent>
        <Stack spacing={2}>
          {isSignup && (
            <TextField
              fullWidth
              label="Name"
              variant="outlined"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            variant="contained"
            color="primary"
            onClick={handleAuth}
            fullWidth
          >
            {isSignup ? "Signup" : "Login"}
          </Button>

          <Button
            variant="text"
            onClick={() => setIsSignup(!isSignup)}
            fullWidth
          >
            {isSignup
              ? "Already have an account? Login"
              : "Don't have an account? Signup"}
          </Button>

          {error && <Alert severity="error">{error}</Alert>}
          {message && <Alert severity="success">{message}</Alert>}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default AuthForm;
