import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  IconButton,
  InputAdornment,
  Link,
  useMediaQuery,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import AuthLeftPanel from "./AuthLeftPanel";
import { useAuthContext } from "../context/AuthContext";
import { authService, getProfile } from "../api/services"; // ✅ import API
import { useProfileContext } from "../context/ProfileContext";

const Login = () => {
  const { saveLoginData } = useAuthContext();
  const { updateProfile } = useProfileContext();

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ optional loader state

  const isShortScreen = useMediaQuery("(max-height: 739px)");

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  const getProfileDetails = async () => {
    try {
      const response = await getProfile.getProfileDetails();  
      if (response.status === 200) {
        const data = response.data.data.success;
      console.log("✅ Profile Data:", data);
      updateProfile(data); // ✅ store in context
      } else {
        console.error("❌ Failed to fetch profile data");
      }
    } catch (err) {
      console.error("❌ Error fetching profile data:", err);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        providerLoginId: username,
        password: password,
        deviceInfo: {
          deviceId: "web-client",
          deviceToken: "NA",
          deviceType: "WEB",
          appVersion: "1.0.0",
        },
      };

      const response = await authService.signIn(payload);

      if (response.status === 200 && response.data?.data?.success) {
        const data = response.data.data.success;

        console.log("✅ Tokens:", data.accessToken, data.refreshToken);

        // ✅ Save tokens in AuthContext + localStorage
        saveLoginData({
          user: { username },
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });
        // ✅ Fetch profile details after login
        await getProfileDetails();
        navigate("/");
      } else {
        setError("Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err?.response?.data?.message || "Server Issue. Please try again later."
      );
    } finally {
      setLoading(false);
    }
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
      {/* ✅ Left Panel */}
      <Box
        sx={{
          flex: { xs: "0 0 auto", md: 1 },
          width: "100%",
          height: { xs: isShortScreen ? "38vh" : "42vh", md: "100vh" },
          flexShrink: 0,
        }}
      >
        <AuthLeftPanel />
      </Box>

      {/* ✅ Right Panel */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 6 },
          py: { xs: isShortScreen ? 0.5 : 1.5, sm: 0 },
          overflow: "hidden",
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
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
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
            Admin Login
          </Typography>

          <Typography
            align="center"
            sx={{
              color: "#64748B",
              mb: 3,
              fontSize: { xs: "13px", md: "15px" },
              lineHeight: 1.5,
              px: { xs: 1, sm: 0 },
            }}
          >
            A central hub to monitor, manage, and optimize your operations with
            real-time insights and complete control.
          </Typography>

          {/* ✅ Form */}
          <form onSubmit={handleSubmit} style={{ width: "100%" }}>
            <TextField
              fullWidth
              label="Username"
              margin="normal"
              size="small"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />

            <TextField
              fullWidth
              label="Password"
              size="small"
              type={showPassword ? "text" : "password"}
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box textAlign="right" mt={1}>
              <Link
                onClick={() => navigate("/forgot-password")}
                sx={{
                  color: "#745EDD",
                  cursor: "pointer",
                  fontSize: 13,
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Forgot password?
              </Link>
            </Box>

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
              disabled={loading}
            >
              {loading ? "Logging in..." : "LOGIN"}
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

export default Login;
