import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, CardContent, Typography, Button, Box, CircularProgress, Chip, Paper } from "@mui/material";
import { doctorDecisionRequest } from "../store/actions/appointmentsActions";

const DoctorDashboard = () => {
  const dispatch = useDispatch();
  const appointments = useSelector(state => state.appointments.myAppointments);
  const loading = useSelector(state => state.appointments.loading);

  // Show only pending appointments for doctor
  const pendingAppointments = appointments.filter(a => a.status === "pending");

  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;

  return (
    <Paper elevation={4} sx={{ p: 3, borderRadius: 3, backgroundColor: '#f5f5f5', maxHeight: '80vh', overflowY: 'auto' }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Doctor Dashboard
      </Typography>

      {pendingAppointments.length === 0 && (
        <Typography variant="body1" color="text.secondary" align="center" mt={2}>
          No pending appointments
        </Typography>
      )}

      <Box display="flex" flexDirection="column" gap={2}>
        {pendingAppointments.map(a => (
          <Card
            key={a.id}
            sx={{
              p: 2,
              borderRadius: 2,
              transition: '0.3s',
              '&:hover': { boxShadow: 8, transform: 'scale(1.02)' },
            }}
          >
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                  Patient: {a.patient}
                </Typography>
                <Chip label={a.status.toUpperCase()} color={a.status === 'pending' ? 'warning' : a.status === 'confirmed' ? 'success' : 'error'} size="small" />
              </Box>
              <Typography variant="body2" sx={{ mb: 1 }}>Doctor ID: {a.doctorId}</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>Notes: {a.notes || 'No notes'}</Typography>

              <Box display="flex" gap={1}>
                <Button
                  variant="contained"
                  color="success"
                  size="small"
                  onClick={() => dispatch(doctorDecisionRequest(a.id, "confirmed"))}
                >
                  Accept
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={() => dispatch(doctorDecisionRequest(a.id, "failed"))}
                >
                  Reject
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Paper>
  );
};

export default DoctorDashboard;
