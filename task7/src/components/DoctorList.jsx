import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Button, Card, CardContent, Typography, Grid, Paper } from '@mui/material';
import { updateStatus } from '../store/actions/appointmentsActions';
import { fetchDoctorsRequest } from '../store/actions/doctorsActions';
import { updateAppointmentStatus } from '../api';

const DoctorList = () => {
  const dispatch = useDispatch();
  const doctors = useSelector(state => state.doctors.list);
  const appointments = useSelector(state => state.appointments.appointments);

  useEffect(() => {
    dispatch(fetchDoctorsRequest());
  }, [dispatch]);

  const handleDecision = async (appointmentId, status) => {
    await updateAppointmentStatus(appointmentId, status);
    dispatch(updateStatus(appointmentId, status));
  };

  return (
    <Paper elevation={4} sx={{ p: 2, borderRadius: 3, maxHeight: '80vh', overflowY: 'auto', backgroundColor: '#f5f5f5' }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Doctor Panel
      </Typography>

      {doctors.map(doc => (
        <Box key={doc.id} mb={3}>
          <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
            {doc.name} - {doc.specialty}
          </Typography>

          <Grid container spacing={2}>
            {appointments
              .filter(app => app.doctorId === doc.id && app.status === 'pending')
              .map(app => (
                <Grid item xs={12} sm={6} key={app.id}>
                  <Card
                    elevation={3}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: '#ffffff',
                      transition: '0.3s',
                      '&:hover': { boxShadow: 8, transform: 'scale(1.02)' },
                    }}
                  >
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        Patient: {app.patient}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        Notes: {app.notes || 'No notes'}
                      </Typography>
                      <Box display="flex" gap={1}>
                        <Button
                          size="small"
                          color="success"
                          variant="contained"
                          onClick={() => handleDecision(app.id, 'confirmed')}
                        >
                          Accept
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          variant="contained"
                          onClick={() => handleDecision(app.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
          </Grid>

          {/* No pending appointments message */}
          {appointments.filter(app => app.doctorId === doc.id && app.status === 'pending').length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              No pending appointments.
            </Typography>
          )}
        </Box>
      ))}
    </Paper>
  );
};

export default DoctorList;
