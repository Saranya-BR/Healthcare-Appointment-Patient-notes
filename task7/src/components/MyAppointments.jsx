import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Card, CardContent, Typography, Chip } from '@mui/material';

const MyAppointments = () => {
  const appointments = useSelector(state => state.appointments.appointments);

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom>My Appointments</Typography>
      {appointments.map(app => (
        <Card key={app.id} sx={{ mb: 1 }}>
          <CardContent>
            <Typography>Patient: {app.patient}</Typography>
            <Typography>Doctor ID: {app.doctorId}</Typography>
            <Typography>Notes: {app.notes}</Typography>
            <Chip label={app.status} color={
              app.status === 'confirmed' ? 'success' :
              app.status === 'rejected' ? 'error' : 'warning'
            } />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default MyAppointments;
