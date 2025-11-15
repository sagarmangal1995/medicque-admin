import React, { useState } from "react";
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  useTheme,
  Grid,
  useMediaQuery,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { authService } from "../../api/services";

const StaffPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [loader, setLoader] = useState(false);
  const [open, setOpen] = useState(false);
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: "Smith",
      mobile: "9876543210",
      age: 40,
      role: "Sales",
      staffId: "D1001",
    },
    {
      id: 2,
      name: "Anna",
      mobile: "9876501234",
      age: 29,
      role: "Customer Support",
      staffId: "N2001",
    },
  ]);

  const [newStaff, setNewStaff] = useState({
    name: "",
    mobile: "",
    age: "",
    role: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setNewStaff({ name: "", mobile: "", age: "", role: "", password: "" });
    setErrors({});
  };

  // Add new staff API call
  const addStaffMember = async () => {
    setLoader(true);
    const payload = {
      fullName: newStaff.name,
      providerLoginId: newStaff.mobile,
      age: parseInt(newStaff.age),
      role: newStaff.role,
      password: newStaff.password,
      provider: "OTP",
      deviceInfo: {
        deviceId: "Web-client",
        deviceToken: "NA",
        deviceType: "WEB",
        appVersion: "1.0.0",
      },
      details: {
        additionalProp1: {},
        additionalProp2: {},
        additionalProp3: {},
      },
    };

    try {
      const response = await authService.addStaff(payload);
      return response.data;
    } catch (error) {
      console.error("Error adding staff member:", error);
      throw error;
    } finally {
      setLoader(false);
    }
  };

  const validateFields = () => {
    let tempErrors = {};

    if (!newStaff.name.trim()) tempErrors.name = "Name is required";

    if (!newStaff.mobile.trim())
      tempErrors.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(newStaff.mobile))
      tempErrors.mobile = "Enter a valid 10-digit mobile number";

    if (!newStaff.age.toString().trim()) tempErrors.age = "Age is required";
    else if (isNaN(newStaff.age) || newStaff.age < 18 || newStaff.age > 70)
      tempErrors.age = "Age must be between 18 and 70";

    if (!newStaff.role.trim()) tempErrors.role = "Select a role";

    if (!newStaff.password.trim()) 
      tempErrors.password = "Password is required";
    else if (newStaff.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setNewStaff({ ...newStaff, [e.target.name]: e.target.value });
    // Clear error for the field being edited
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async () => {
    if (!validateFields()) return;

    try {
      // Call the API to add staff
      const response = await addStaffMember();
      
      // Generate a staff ID (you can customize this logic)
      const staffId = `S${(staff.length + 1).toString().padStart(4, '0')}`;
      
      // Add to local state with response data
      const newEntry = {
        id: staff.length + 1,
        name: newStaff.name,
        mobile: newStaff.mobile,
        age: parseInt(newStaff.age),
        role: newStaff.role,
        staffId: response?.staffId || staffId, // Use API response staffId if available
      };

      setStaff([...staff, newEntry]);
      handleClose();
      setAlert({
        open: true,
        message: "Staff member added successfully!",
        severity: "success",
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error?.response?.data?.message || "Failed to add staff member. Please try again.",
        severity: "error",
      });
    }
  };

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "center",
          mb: 2,
          gap: isMobile ? 2 : 0,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={600}
          sx={{ fontSize: { xs: 20, sm: 24, md: 26 } }}
        >
          Staff Management
        </Typography>

        <Button
          variant="contained"
          onClick={handleOpen}
          sx={{
            bgcolor: "#745EDD",
            "&:hover": { bgcolor: "#6546DA" },
            textTransform: "none",
            borderRadius: 2,
            px: 3,
            fontWeight: 500,
          }}
        >
          + Add Staff
        </Button>
      </Box>

      {/* Table */}
      <Paper
        sx={{
          p: { xs: 1, sm: 2 },
          borderRadius: 3,
          overflowX: "auto",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 4px 14px rgba(0,0,0,0.06)"
              : "0 4px 12px rgba(255,255,255,0.02)",
        }}
      >
        <Table size={isMobile ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Mobile</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Age</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Staff ID</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {staff.map((s) => (
              <TableRow
                key={s.id}
                sx={{
                  "&:hover": {
                    bgcolor:
                      theme.palette.mode === "light"
                        ? "rgba(0,0,0,0.03)"
                        : "rgba(255,255,255,0.02)",
                  },
                }}
              >
                <TableCell>{s.name}</TableCell>
                <TableCell>{s.mobile}</TableCell>
                <TableCell>{s.age}</TableCell>
                <TableCell>{s.role}</TableCell>
                <TableCell>{s.staffId}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Add Staff Modal */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 600,
            fontSize: "1.25rem",
            pb: 1,
          }}
        >
          Add New Staff Member
        </DialogTitle>

        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={newStaff.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                disabled={loader}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Mobile Number"
                name="mobile"
                value={newStaff.mobile}
                onChange={handleChange}
                error={!!errors.mobile}
                helperText={errors.mobile}
                inputProps={{ maxLength: 10 }}
                disabled={loader}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Age"
                name="age"
                type="number"
                value={newStaff.age}
                onChange={handleChange}
                error={!!errors.age}
                helperText={errors.age}
                disabled={loader}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Role"
                name="role"
                value={newStaff.role}
                onChange={handleChange}
                error={!!errors.role}
                helperText={errors.role}
                disabled={loader}
              >
                <MenuItem value="Admin">Admin</MenuItem>
                <MenuItem value="Customer Support">Customer Support</MenuItem>
                <MenuItem value="Sales">Sales</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                value={newStaff.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                disabled={loader}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 2.5,
            pt: 1,
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            onClick={handleClose}
            disabled={loader}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              borderColor: "#745EDD",
              color: "#745EDD",
              "&:hover": {
                borderColor: "#6546DA",
                bgcolor: "rgba(116, 94, 221, 0.04)",
              },
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loader}
            sx={{
              bgcolor: "#745EDD",
              "&:hover": { bgcolor: "#6546DA" },
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              minWidth: 100,
            }}
          >
            {loader ? <CircularProgress size={24} color="inherit" /> : "Submit"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={alert.open}
        autoHideDuration={4000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={alert.severity}
          sx={{ width: "100%", borderRadius: 2 }}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default StaffPage;