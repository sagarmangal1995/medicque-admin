// src/context/ThemeContext.jsx
import React, { createContext, useMemo, useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

export const ThemeContext = createContext();

export const ThemeContextProvider = ({ children }) => {
  const [mode, setMode] = useState("light");

  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                background: {
                  default: "#f4f6f8",
                  paper: "#ffffff",
                  sidebar: "#ffffff",
                  appbar: "#ffffff",
                },
                text: {
                  primary: "#111827",
                  secondary: "#4b5563",
                },
                divider: "#e5e7eb",
              }
            : {
                background: {
                  default: "#0d1117",
                  paper: "#161b22",
                  sidebar: "#161b22",
                  appbar: "#0d1117",
                },
                text: {
                  primary: "#e5e7eb",
                  secondary: "#9ca3af",
                },
                divider: "#2d333b",
              }),
        },
        shape: { borderRadius: 10 },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                transition: "background-color 0.3s ease, color 0.3s ease",
              },
            },
          },
          MuiDrawer: {
            styleOverrides: {
              paper: ({ theme }) => ({
                backgroundColor: theme.palette.background.sidebar,
                borderRight: "1px solid",
                borderColor: theme.palette.divider,
                transition: "all 0.3s ease",
              }),
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: ({ theme }) => ({
                backgroundColor: theme.palette.background.appbar,
                color: theme.palette.text.primary,
                boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
              }),
            },
          },
          MuiCard: {
            styleOverrides: {
              root: ({ theme }) => ({
                backgroundColor: theme.palette.background.paper,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 6px rgba(0,0,0,0.05)"
                    : "0 2px 8px rgba(0,0,0,0.3)",
                transition: "background-color 0.3s ease, box-shadow 0.3s ease",
              }),
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
