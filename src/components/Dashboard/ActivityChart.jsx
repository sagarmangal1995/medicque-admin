// src/components/Dashboard/ActivityChart.jsx
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@mui/material";

const data = [
  { name: "Jan", value: 35 },
  { name: "Feb", value: 68 },
  { name: "Mar", value: 72 },
  { name: "Apr", value: 60 },
  { name: "May", value: 78 },
  { name: "Jun", value: 95 },
  { name: "Jul", value: 120 },
];

const ActivityChart = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: -10, bottom: 0 }}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}
        />
        <XAxis
          dataKey="name"
          tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          contentStyle={{
            backgroundColor: isDark ? "#1E1E1E" : "#fff",
            borderRadius: "10px",
            boxShadow: isDark
              ? "0 4px 10px rgba(255,255,255,0.1)"
              : "0 4px 10px rgba(0,0,0,0.1)",
            border: "none",
          }}
          labelStyle={{ color: theme.palette.text.primary }}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={theme.palette.primary.main}
          strokeWidth={2.5}
          dot={{ r: 4, strokeWidth: 2, fill: theme.palette.background.paper }}
          activeDot={{
            r: 6,
            stroke: theme.palette.primary.main,
            fill: theme.palette.background.default,
          }}
          animationDuration={800}
          animationEasing="ease-in-out"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ActivityChart;
