import React from "react";
import { Typography, TextField, Button, Box, Paper } from "@mui/material";

const SettingsPage = () => {
  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3, borderRadius: 3, maxWidth: 500 }}>
        <Typography variant="h6" gutterBottom>
          Update Admin Info
        </Typography>

        <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Name" variant="outlined" fullWidth />
          <TextField label="Email" variant="outlined" fullWidth />
          <TextField label="Password" type="password" variant="outlined" fullWidth />
          <Button variant="contained" size="large">
            Save Changes
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default SettingsPage;
