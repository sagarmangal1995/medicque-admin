// src/components/Navigation/DashboardLayout.jsx
import React, { useState, useEffect } from "react";
import { Box, Toolbar, useScrollTrigger, Fade, useTheme } from "@mui/material";
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import AppBarTop from "./AppBarTop";
import SideDrawer from "./SideDrawer";

const drawerWidth = 240;

// Elevation on scroll (optional)
function ElevationScroll({ children }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children, {
    elevation: trigger ? 6 : 0,
    sx: {
      backdropFilter: "blur(10px)",
      backgroundColor: trigger
        ? "rgba(255,255,255,0.8)"
        : "rgba(255,255,255,0.5)",
      transition: "all 0.3s ease-in-out",
    },
  });
}

const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Animate content entry after mount
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: isDark ? "#0f1116" : "#f9fafb",
        minHeight: "100vh",
        transition: "background-color 0.4s ease",
      }}
    >
      {/* Top App Bar with Elevation Scroll */}
      <ElevationScroll>
        <AppBarTop handleDrawerToggle={handleDrawerToggle} />
      </ElevationScroll>

      {/* Sidebar Drawer */}
      <SideDrawer
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />

      {/* Main Content Area */}
      <Box
        component={motion.main}
        key="main-content"
        initial={{ opacity: 0, y: 20 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background:
            theme.palette.mode === "light"
              ? "linear-gradient(180deg, #f9fafb 0%, #f0f2f5 100%)"
              : "linear-gradient(180deg, #121417 0%, #0f1116 100%)",
          transition: "all 0.4s ease",
          borderTopLeftRadius: { sm: 24 },
          borderTopRightRadius: { sm: 24 },
          overflowX: "hidden",
        }}
      >
        <Toolbar />

        <Fade in={mounted} timeout={600}>
          <Box
            sx={{
            //   mt: 1,
            //   minHeight: "80vh",
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Outlet /> {/* Where your nested pages render */}
          </Box>
        </Fade>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
