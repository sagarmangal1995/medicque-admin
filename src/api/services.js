// src/api/services.js
import apiClient from "./axios";

// Auth Services
export const authService = {
  signIn: (payload) => apiClient.post("/sign-in", payload),
  addStaff: (payload) => apiClient.post("/sign-up", payload),
};

// Profile Services
export const getProfile = {
  getProfileDetails: () => apiClient.get("/patient/get-profile"),
  submitProfileChanges: (payload) => apiClient.post("/patient/profile", payload),
};

//doctor data
export const getDoctorData = {
  getDoctorDetails: () => apiClient.get("/admin/get-pending-doctors"),
};

// KYC Services
export const kycService = {
  approveKYC: (payload) => apiClient.post("/admin/update-kyc-status", payload),
  rejectKYC: (payload) => apiClient.post("/admin/update-kyc-status", payload),
};