import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardHome from "./components/Dashboard/DashboardHome";
import ProtectedRoute from "./components/Shared/ProtectedRoute";

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <DashboardHome />
        </ProtectedRoute>
      }
    />
  </Routes>
);

export default AppRoutes;
