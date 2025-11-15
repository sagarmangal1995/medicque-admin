// src/components/Dashboard/StatsCard.jsx
import React from "react";
import { Box, Typography, useTheme, Paper } from "@mui/material";
import { motion } from "framer-motion";

const StatsCard = ({ title, count, color }) => {
  const theme = useTheme();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 3,
          backdropFilter: "blur(8px)",
          background:
            theme.palette.mode === "light"
              ? "rgba(255, 255, 255, 0.8)"
              : "rgba(30, 30, 30, 0.7)",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 4px 15px rgba(0,0,0,0.05)"
              : "0 4px 15px rgba(0,0,0,0.4)",
          transition: "all 0.3s ease",
          border: `1px solid ${
            theme.palette.mode === "light"
              ? "rgba(255,255,255,0.6)"
              : "rgba(255,255,255,0.1)"
          }`,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            color: theme.palette.text.secondary,
            mb: 1,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          fontWeight={700}
          textAlign="center"
          sx={{
            color: theme.palette[color.split(".")[0]].main,
            letterSpacing: 1,
          }}
        >
          {count}
        </Typography>
      </Paper>
    </motion.div>
  );
};

export default StatsCard;
