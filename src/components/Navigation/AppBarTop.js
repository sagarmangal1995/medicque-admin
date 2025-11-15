import React, { useContext, useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Tooltip,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { ThemeContext } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import logoLight from "../../Assets/logoLight.png";
import logoDark from "../../Assets/medicqueLogo.png";
import { useProfileContext } from "../../context/ProfileContext";
import { useAuthContext } from "../../context/AuthContext";

const AppBarTop = ({ handleDrawerToggle }) => {
  const { mode, toggleTheme } = useContext(ThemeContext);
  const { clearProfile, profile } = useProfileContext();
  const { logout } = useAuthContext();
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();

  const handleProfileClick = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    clearProfile();
    logout();
    localStorage.clear();
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        bgcolor:
          mode === "light"
            ? theme.palette.background.paper
            : theme.palette.background.default,
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <IconButton
          color="inherit"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <Box
          sx={{ display: "flex", alignItems: "center", flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          <Box
            component="img"
            src={mode === "light" ? logoLight : logoDark}
            alt="Logo"
            sx={{ height: 40, opacity: 0.95 }}
          />
        </Box>

        <IconButton color="inherit" onClick={toggleTheme} sx={{ mr: 1 }}>
          {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>

        <Tooltip title="Profile">
          <IconButton color="inherit" onClick={handleProfileClick}>
            <Avatar
              src={profile?.imagePath || ""}
              sx={{
                bgcolor: theme.palette.secondary.main,
                width: 32,
                height: 32,
                fontWeight: 600,
              }}
            >
              {profile?.fullName ? profile.fullName.charAt(0) : "A"}
            </Avatar>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 3,
            sx: {
              bgcolor: theme.palette.background.paper,
              color: theme.palette.text.primary,
              borderRadius: 2,
              mt: 1,
              minWidth: 160,
            },
          }}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <MenuItem
            onClick={() => {
              navigate("/profile");
              handleMenuClose();
            }}
          >
            My Profile
          </MenuItem>
          <MenuItem
            onClick={handleLogout}
            sx={{ color: theme.palette.error.main, fontWeight: 500 }}
          >
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default AppBarTop;
