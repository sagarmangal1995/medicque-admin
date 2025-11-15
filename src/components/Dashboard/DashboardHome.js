// src/components/Dashboard/DashboardHome.jsx
import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  MenuItem,
  useTheme,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { motion } from "framer-motion";
import StatsCard from "./StatsCard";
import { useAuthContext } from "../../context/AuthContext";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneIcon from "@mui/icons-material/Phone";
import { getDoctorData, kycService } from "../../api/services";

const DashboardHome = () => {
  const theme = useTheme();
  const { user, authTokens } = useAuthContext();
  const [doctorData, setDoctorData] = React.useState([]);
  const stats = [
    { title: "Pending Approvals", count: 5, color: "error.main" },
    { title: "Expiring Subscriptions", count: 3, color: "warning.main" },
    { title: "Complaints", count: 2, color: "primary.main" },
    { title: "Active Users", count: 120, color: "success.main" },
  ];

  const doctors = [
    {
      id: 9,
      name: "Dr. Amir Singh",
      phone: "+1 234 567 890",
      date: "24-01-2025",
      time: "09:00 AM",
      clinic: "CityCare Clinic",
      pincode: "411001",
      status: "pending",
    },
    {
      id: 8,
      name: "Dr. Nisha Tandon",
      phone: "+1 234 567 890",
      date: "24-01-2025",
      time: "09:00 AM",
      clinic: "CityCare Clinic",
      pincode: "411001",
      status: "pending",
    },
    {
      id: 4,
      name: "Dr. Sarah Lee",
      phone: "+1 345 678 9012",
      date: "25-01-2025",
      time: "10:30 AM",
      clinic: "Health Center",
      pincode: "411002",
      status: "pending",
    },
    {
      id: 3,
      name: "Dr. Michael Brown",
      phone: "+1 456 789 0123",
      date: "26-01-2025",
      time: "01:00 PM",
      clinic: "Wellness Hub",
      pincode: "411003",
      status: "pending",
    },
    {
      id: 15,
      name: "Dr. Emily White",
      phone: "+1 567 890 1234",
      date: "27-01-2025",
      time: "03:15 PM",
      clinic: "FitLife Clinic",
      pincode: "411004",
      status: "onboarded",
    },
  ];
  const fetchDoctorData = async () => {
    try {
      const response = await getDoctorData.getDoctorDetails();
      setDoctorData(response.data.data.success);
      console.log("Doctor Data:", response.data.data.success);
    } catch (error) {
      console.error("Error fetching doctor data:", error);
    }
  };
  React.useEffect(() => {
    fetchDoctorData();
  }, []);
  // approve KYC function
  const approveKYC = async (doctorId) => {
    try {
      const payload = {
        doctorId: doctorId,
        status: "APPROVED",
      };
      const response = await kycService.approveKYC(payload);
      console.log("KYC Approved:", response.data);
      // Refresh doctor data after approval
      fetchDoctorData();
    } catch (error) {
      console.error("Error approving KYC:", error);
    }
  };
  // reject KYC function
  const rejectKYC = async (doctorId) => {
    try {
      const payload = {
        doctorId: doctorId,
        status: "REJECTED",
      };
      const response = await kycService.rejectKYC(payload);
      console.log("KYC Rejected:", response.data);
      // Refresh doctor data after rejection
      fetchDoctorData();
    } catch (error) {
      console.error("Error rejecting KYC:", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <Box sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
        {/* Greeting */}
        <Typography
          variant="h5"
          fontWeight={700}
          gutterBottom
          sx={{
            color: theme.palette.text.primary,
            mb: { xs: 2, sm: 3 },
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          Welcome back, Admin 👋
        </Typography>

        {/* Stat Cards */}
        <Grid container spacing={2} sx={{ mb: { xs: 3, md: 4 } }}>
          {stats.map((item, i) => (
            <Grid item xs={12} sm={6} md={3} key={item.title}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              >
                <StatsCard
                  title={item.title}
                  count={item.count}
                  color={item.color}
                />
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Pending Approvals Section */}
        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, sm: 3 },
            borderRadius: 3,
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            overflowX: "auto", // horizontal scroll for small screens
          }}
        >
          {/* Header */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            flexDirection={{ xs: "column", sm: "row" }}
            gap={2}
            sx={{ mb: 2 }}
          >
            <Box textAlign={{ xs: "center", sm: "left" }}>
              <Typography variant="h6" fontWeight={700}>
                Manage Doctor List
              </Typography>
            </Box>

            <Box
              display="flex"
              flexDirection={{ xs: "column", sm: "row" }}
              gap={2}
              alignItems={{ xs: "stretch", sm: "center" }}
              width={{ xs: "100%", sm: "auto" }}
            >
              <TextField
                placeholder="Search Doctor or Clinics..."
                size="small"
                variant="outlined"
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                select
                size="small"
                defaultValue="All"
                sx={{ minWidth: { xs: "100%", sm: 140 } }}
              >
                <MenuItem value="All">All Status</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Approved">Approved</MenuItem>
                <MenuItem value="Rejected">Rejected</MenuItem>
              </TextField>
            </Box>
          </Box>

          {/* Table (responsive scroll) */}
          <Box sx={{ width: "100%", overflowX: "auto" }}>
            <Table size="small">
              <TableHead >
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold" }}>Sr. No.</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Doctor Name</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Date & Time</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Clinic / Pincode</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Approve / Reject</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {doctorData
                  .filter((doc) => doc.role === "DOCTOR")
                  .sort((a, b) => new Date(b.createdOn) - new Date(a.createdOn))
                  .map((doc, index) => {
                    const dateObj = new Date(doc.createdOn);
                    const formattedDate = dateObj.toLocaleDateString("en-GB");
                    const formattedTime = dateObj.toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    return (
                      <TableRow key={doc.doctorId}>
                        <TableCell>{index + 1}</TableCell>

                        <TableCell>
                          <Typography fontWeight={600}>
                            {doc.fullName}
                          </Typography>
                          <Box display="flex" alignItems="center" gap={1}>
                            <PhoneIcon fontSize="small" color="disabled" />
                            <Typography variant="body2" color="text.secondary">
                              {doc.mobileNumber}
                            </Typography>
                          </Box>
                        </TableCell>

                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <CalendarTodayIcon
                              fontSize="small"
                              color="disabled"
                            />
                            <Typography variant="body2">
                              {formattedDate}
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center" gap={1}>
                            <AccessTimeIcon fontSize="small" color="disabled" />
                            <Typography variant="body2">
                              {formattedTime}
                            </Typography>
                          </Box>
                        </TableCell>

                        <TableCell>
                          <Typography fontWeight={500}>
                            {doc.clinicName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {doc.pinCode}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          {doc.KYCStatus === "APPROVED" ? (
                            <Button
                              variant="outlined"
                              size="small"
                              sx={{
                                color: "success.main",
                                borderColor: "success.main",
                                textTransform: "none",
                                fontWeight: 600,
                                bgcolor: "#f5fff5",
                              }}
                            >
                              Clinic Onboarded
                            </Button>
                          ) : (
                            <Box
                              display="flex"
                              gap={1}
                              flexDirection={{ xs: "column", sm: "row" }}
                            >
                              <Button
                                variant="contained"
                                size="small"
                                fullWidth={{ xs: true, sm: false }}
                                sx={{
                                  bgcolor: "success.main",
                                  textTransform: "none",
                                  "&:hover": { bgcolor: "success.dark" },
                                }}
                                onClick={() => approveKYC(doc.doctorId)}
                              >
                                Approve
                              </Button>
                              <Button
                                variant="contained"
                                size="small"
                                fullWidth={{ xs: true, sm: false }}
                                sx={{
                                  bgcolor: "error.main",
                                  textTransform: "none",
                                  "&:hover": { bgcolor: "error.dark" },
                                }}
                                onClick={() => rejectKYC(doc.doctorId)}
                              >
                                Reject
                              </Button>
                            </Box>
                          )}
                        </TableCell>

                        <TableCell>
                          <Button
                            variant="text"
                            sx={{
                              color: "#6C63FF",
                              textTransform: "none",
                              fontWeight: 600,
                            }}
                          >
                            View details
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </Box>
        </Paper>
      </Box>
    </motion.div>
  );
};

export default DashboardHome;
