import React, { useState } from "react";
import AuthForm from "./AuthForm";
import QuestionForm from "./QuestionForm";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Paper
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// 🌟 Slate Gray + Teal Theme
const theme = createTheme({
  palette: {
    primary: {
      main: "#455a64", // slate gray (top bar)
    },
    secondary: {
      main: "#009688", // teal accent
    },
    background: {
      default: "#eceff1", // light gray background
      paper: "#ffffff",   // clean white cards
    },
    text: {
      primary: "#212121", // charcoal text
      secondary: "#009688", // teal accent for highlights
    },
  },
  typography: {
    fontFamily: "Poppins, Arial, sans-serif",
    h5: { fontWeight: 600 },
    body1: { lineHeight: 1.6 },
  },
});

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    setIsLoggedIn(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          backgroundColor: theme.palette.background.default,
          display: "flex",
          flexDirection: "column"
        }}
      >
        {/* Top Navigation Bar */}
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Study Assistant
            </Typography>
            {isLoggedIn && (
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container maxWidth="sm" sx={{ mt: 5, flexGrow: 1 }}>
          <Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
            {!isLoggedIn ? (
              <AuthForm onLogin={() => setIsLoggedIn(true)} />
            ) : (
              <div>
                {/* Show Welcome message with name or email */}
                <Typography variant="h5" gutterBottom color="text.primary">
                  Welcome {auth.currentUser?.displayName || auth.currentUser?.email} 🎉
                </Typography>
                <QuestionForm />
              </div>
            )}
          </Paper>
        </Container>

        {/* Footer Bar */}
        <AppBar
          position="static"
          sx={{ backgroundColor: "#37474f", mt: "auto" }} // dark slate footer
        >
          <Toolbar sx={{ justifyContent: "center" }}>
            <Typography variant="body2" sx={{ color: "#ffffff" }}>
              © Developed by Mehak Arif — All Rights Reserved
            </Typography>
          </Toolbar>
        </AppBar>
      </Box>
    </ThemeProvider>
  );
}

export default App;
