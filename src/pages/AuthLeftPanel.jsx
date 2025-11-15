import React from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";
import logo from "../Assets/medicqueLogo.png";
import dots from "../Assets/dotsPattern.png";

const AuthLeftPanel = () => {
  // ✅ Detect short screens (like iPhone SE)
  const isShortScreen = useMediaQuery("(max-height: 739px)");

  return (
    <Box
      sx={{
        width: "100%",
        height: { xs: isShortScreen ? "auto" : "46vh", md: "100vh" },
        bgcolor: "#745EDD",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
        p: { xs: isShortScreen ? 2 : 3, md: 6 },
      }}
    >
      {/* ✅ Logo */}
      <Box
        component="img"
        src={logo}
        alt="MedicQue Logo"
        sx={{
          width: { xs: isShortScreen ? 80 : 100, md: 150 },
          position: "absolute",
          top: { xs: isShortScreen ? 10 : 16, md: 40 },
          left: { xs: 16, md: 40 },
        }}
      />

      {/* ✅ Decorative Dots */}
      <Box
        component="img"
        src={dots}
        alt="dots"
        sx={{
          position: "absolute",
          right: { xs: 20, md: 60 },
          top: { xs: 40, md: 80 },
          opacity: 0.3,
          width: { xs: isShortScreen ? 90 : 120, md: 180 },
        }}
      />

      {/* ✅ Text */}
      <Typography
        sx={{
          fontFamily: "Radio Canada Big, sans-serif",
          fontWeight: 600,
          fontSize: {
            xs: isShortScreen ? "26px" : "32px",
            md: "50px",
          },
          lineHeight: "120%",
          mt: { xs: isShortScreen ? 8 : 6, md: 0 },
        }}
      >
        Admin Dashboard
      </Typography>

      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 500,
          fontSize: {
            xs: isShortScreen ? "13px" : "14px",
            md: "16px",
          },
          opacity: 0.9,
          mb: { xs: isShortScreen ? 2 : 3 },
        }}
      >
        Manage, monitor & master
      </Typography>

      {/* ✅ Divider */}
      <Box
        sx={{
          width: { xs: "45px", md: "60px" },
          height: "2px",
          bgcolor: "#D9D9D9",
        }}
      />
    </Box>
  );
};

export default AuthLeftPanel;
