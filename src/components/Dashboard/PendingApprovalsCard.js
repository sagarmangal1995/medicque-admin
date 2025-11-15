import React from "react";
import { Paper, Typography } from "@mui/material";

const PendingApprovalsCard = () => (
  <Paper sx={{ p: 2 }}>
    <Typography variant="h6">Pending Approvals</Typography>
    <Typography variant="body1">5 Requests Awaiting Approval</Typography>
  </Paper>
);

export default PendingApprovalsCard;
