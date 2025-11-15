// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeContextProvider } from "./context/ThemeContext";

import ProtectedRoute from "./components/Shared/ProtectedRoute";
import DashboardLayout from "./components/Navigation/DashboardLayout";

// Dashboard pages
import DashboardHome from "./components/Dashboard/DashboardHome";
import StaffPage from "./components/Staff/StaffDashboard";
import SettingsPage from "./components/Settings/SettingsDashboard";

// Auth pages
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPassword";
import { ProfileProvider } from "./context/ProfileContext";
import ProfilePage from "./pages/ProfilePage";
import ClinicManagement from "./components/ClinicManagement/ClinicDashboard";

const App = () => {
  return (
    <ThemeContextProvider>
      <AuthProvider>
        <ProfileProvider>
          <Router>
            <Routes>
              {/* 🟢 Public Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* 🔒 Protected Routes */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardHome />} />
                <Route path="staff" element={<StaffPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="clinic-dashboard" element={<ClinicManagement />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<LoginPage />} />
            </Routes>
          </Router>
        </ProfileProvider>
      </AuthProvider>
    </ThemeContextProvider>
  );
};

export default App;
