import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  IconButton,
  InputAdornment,
  useMediaQuery,
} from "@mui/material";
import { ChevronLeft, Lock, Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import AuthLeftPanel from "./AuthLeftPanel";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const isShortScreen = useMediaQuery("(max-height: 739px)");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword)
      return setError("Please fill out both fields.");
    if (newPassword !== confirmPassword)
      return setError("Passwords do not match.");
    setError("");
    console.log("Password reset successful!");
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        height: "100dvh",
        width: "100%",
        overflow: "hidden",
        bgcolor: "#F9FAFB",
      }}
    >
      {/* Left Panel */}
      <Box
        sx={{
          flex: { xs: "0 0 auto", md: 1 },
          width: "100%",
          height: { xs: isShortScreen ? "38vh" : "42vh", md: "100vh" },
        }}
      >
        <AuthLeftPanel />
      </Box>

      {/* Right Panel */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 6 },
          py: { xs: isShortScreen ? 0.5 : 1.5, sm: 0 },
        }}
      >
        <Paper
          elevation={8}
          sx={{
            width: "100%",
            maxWidth: 400,
            p: { xs: 3, md: 5 },
            borderRadius: 5,
            bgcolor: "#fff",
            boxShadow:
              "0px 8px 25px rgba(0, 0, 0, 0.06), 0px 4px 10px rgba(0, 0, 0, 0.04)",
          }}
        >
          <IconButton onClick={() => navigate("/login")} sx={{ mb: 1 }}>
            <ChevronLeft sx={{ color: "#745EDD" }} />
          </IconButton>

          <Typography
            variant="h5"
            align="center"
            sx={{
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: "20px", md: "22px" },
              color: "#111",
            }}
          >
            Reset Password
          </Typography>

          <Typography
            align="center"
            sx={{
              color: "#64748B",
              mb: 3,
              fontSize: { xs: "13px", md: "15px" },
              lineHeight: 1.5,
            }}
          >
            Enter your new password below.
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="New Password"
              type={showPassword ? "text" : "password"}
              size="small"
              margin="normal"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#745EDD" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((p) => !p)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              size="small"
              margin="normal"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: "#745EDD" }} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                mt: 3,
                py: 1.2,
                bgcolor: "#745EDD",
                "&:hover": { bgcolor: "#6546DA" },
                fontWeight: 600,
                fontSize: 14,
                borderRadius: 10,
              }}
            >
              RESET PASSWORD
            </Button>

            {error && (
              <Typography
                color="error"
                variant="body2"
                mt={2}
                textAlign="center"
              >
                {error}
              </Typography>
            )}
          </form>
        </Paper>
      </Box>
    </Box>
  );
};

export default ResetPassword;
