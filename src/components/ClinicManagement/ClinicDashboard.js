import React, { useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Chip,
  Stack,
  Divider,
  Collapse
} from '@mui/material';
import { Edit, CheckCircle, Cancel, ExpandMore, ChevronRight } from '@mui/icons-material';
import { TreeView, TreeItem } from '@mui/lab';

// Clinic Management screen (single-file example)
// - Shows a table of doctors. Each doctor row contains a TreeView showing the clinics for that doctor.
// - Actions: Edit (opens dialog with full details), Approve, Reject for both doctor and clinics (in dialog).
// - Replace mockData with API data & call APIs in handlers.

const mockData = [
  {
    doctorId: 'd1',
    name: 'Dr. Asha Sharma',
    email: 'asha.sharma@example.com',
    status: 'pending', // pending | approved | rejected
    clinics: [
      { clinicId: 'c1', name: 'Prime Care - Andheri', address: 'Andheri West, Mumbai', status: 'pending' },
      { clinicId: 'c2', name: 'Prime Care - Bandra', address: 'Bandra West, Mumbai', status: 'approved' }
    ]
  },
  {
    doctorId: 'd2',
    name: 'Dr. Rohit Verma',
    email: 'rohit.verma@example.com',
    status: 'approved',
    clinics: [
      { clinicId: 'c3', name: 'Healing Hands - Thane', address: 'Thane, Mumbai', status: 'approved' }
    ]
  }
];

export default function ClinicManagement() {
  const [data, setData] = useState(mockData);
  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState({ type: 'doctor', doctor: null, clinic: null });

  // Open the edit/details dialog for either a doctor or a specific clinic
  const handleOpenEdit = (doctor, clinic = null) => {
    setSelected({ type: clinic ? 'clinic' : 'doctor', doctor, clinic });
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
    setSelected({ type: 'doctor', doctor: null, clinic: null });
  };

  // Approve or reject either doctor or clinic. In real app call API and refresh.
  const handleSetStatus = (doctorId, clinicId = null, newStatus) => {
    setData(prev =>
      prev.map(doc => {
        if (doc.doctorId !== doctorId) return doc;
        if (!clinicId) {
          // change doctor status
          return { ...doc, status: newStatus };
        }
        // change clinic status
        return {
          ...doc,
          clinics: doc.clinics.map(cl => (cl.clinicId === clinicId ? { ...cl, status: newStatus } : cl))
        };
      })
    );

    // If dialog is open update selected state too
    setSelected(prev => {
      if (!prev.doctor) return prev;
      if (prev.doctor.doctorId !== doctorId) return prev;
      if (!clinicId) return { ...prev, doctor: { ...prev.doctor, status: newStatus } };
      return { ...prev, clinic: { ...prev.clinic, status: newStatus } };
    });
  };

  return (
    <Box p={2}>
      <Typography variant="h5" mb={2}>
        Clinic & Doctor Management
      </Typography>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Doctor / Clinics (tree)</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map(doctor => (
              <TableRow key={doctor.doctorId}>
                <TableCell>
                  {/* TreeView inside table cell to show doctor -> clinics */}
                  <TreeView
                    defaultCollapseIcon={<ExpandMore />}
                    defaultExpandIcon={<ChevronRight />}
                    sx={{ flexGrow: 1 }}
                  >
                    <TreeItem
                      nodeId={doctor.doctorId}
                      label={
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Typography variant="subtitle1">{doctor.name}</Typography>
                          <Chip label={doctor.status} size="small" />
                        </Stack>
                      }
                    >
                      {doctor.clinics.map(clinic => (
                        <TreeItem
                          key={clinic.clinicId}
                          nodeId={clinic.clinicId}
                          label={
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography variant="body2">{clinic.name}</Typography>
                              <Chip label={clinic.status} size="small" />
                            </Stack>
                          }
                        />
                      ))}
                    </TreeItem>
                  </TreeView>
                </TableCell>

                <TableCell>{doctor.email}</TableCell>

                <TableCell>
                  <Chip label={doctor.status} />
                </TableCell>

                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {/* Edit doctor */}
                    <IconButton
                      onClick={() => handleOpenEdit(doctor)}
                      size="small"
                      title="Open doctor details"
                    >
                      <Edit />
                    </IconButton>

                    {/* Approve doctor quick action */}
                    <IconButton
                      onClick={() => handleSetStatus(doctor.doctorId, null, 'approved')}
                      size="small"
                      title="Approve doctor"
                    >
                      <CheckCircle />
                    </IconButton>

                    {/* Reject doctor quick action */}
                    <IconButton
                      onClick={() => handleSetStatus(doctor.doctorId, null, 'rejected')}
                      size="small"
                      title="Reject doctor"
                    >
                      <Cancel />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit / Details Dialog */}
      <Dialog open={openDialog} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>
          {selected.type === 'clinic'
            ? `Clinic: ${selected.clinic?.name}`
            : `Doctor: ${selected.doctor?.name}`}
        </DialogTitle>

        <DialogContent dividers>
          {/* Doctor block */}
          {selected.doctor && (
            <Box mb={2}>
              <Typography variant="subtitle1">Doctor details</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography><strong>Name:</strong> {selected.doctor.name}</Typography>
              <Typography><strong>Email:</strong> {selected.doctor.email}</Typography>
              <Typography><strong>Status:</strong> {selected.doctor.status}</Typography>
              <Box mt={1}>
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    onClick={() => handleSetStatus(selected.doctor.doctorId, null, 'approved')}
                    startIcon={<CheckCircle />}
                  >
                    Approve Doctor
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => handleSetStatus(selected.doctor.doctorId, null, 'rejected')}
                    startIcon={<Cancel />}
                  >
                    Reject Doctor
                  </Button>
                </Stack>
              </Box>
            </Box>
          )}

          {/* If opening clinic details, show clinic block first */}
          {selected.clinic && (
            <Box mt={2}>
              <Typography variant="subtitle1">Clinic details</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography><strong>Name:</strong> {selected.clinic.name}</Typography>
              <Typography><strong>Address:</strong> {selected.clinic.address}</Typography>
              <Typography><strong>Status:</strong> {selected.clinic.status}</Typography>
              <Box mt={1}>
                <Stack direction="row" spacing={1}>
                  <Button
                    variant="contained"
                    onClick={() => handleSetStatus(selected.doctor.doctorId, selected.clinic.clinicId, 'approved')}
                    startIcon={<CheckCircle />}
                  >
                    Approve Clinic
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => handleSetStatus(selected.doctor.doctorId, selected.clinic.clinicId, 'rejected')}
                    startIcon={<Cancel />}
                  >
                    Reject Clinic
                  </Button>
                </Stack>
              </Box>
            </Box>
          )}

          {/* Show all clinics for the selected doctor */}
          {selected.doctor && (
            <Box mt={3}>
              <Typography variant="subtitle1">All Clinics of this Doctor</Typography>
              <Divider sx={{ my: 1 }} />

              <Stack spacing={1}>
                {selected.doctor.clinics?.map(cl => (
                  <Paper key={cl.clinicId} sx={{ p: 1 }} elevation={1}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography variant="body1">{cl.name}</Typography>
                        <Typography variant="caption">{cl.address}</Typography>
                      </Box>

                      <Box>
                        <Chip label={cl.status} sx={{ mr: 1 }} />
                        <Button size="small" onClick={() => handleOpenEdit(selected.doctor, cl)}>
                          Edit Clinic
                        </Button>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
