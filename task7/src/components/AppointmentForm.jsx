import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {Box,TextField,MenuItem,Button,Snackbar,Alert,Typography,Paper,Divider,} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import PublishIcon from '@mui/icons-material/Publish';
import { fetchDoctorsRequest } from '../store/actions/doctorsActions';
import { saveDraftRequest, publishAppointmentRequest } from '../store/actions/appointmentsActions';

const AppointmentForm = () => {
  const dispatch = useDispatch();
  const doctors = useSelector(state => state.doctors.list);
  const error = useSelector(state => state.appointments.error);

  const [patientName, setPatientName] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [notes, setNotes] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    dispatch(fetchDoctorsRequest());
  }, [dispatch]);

  const handleSaveDraft = () => {
    if (!patientName || !selectedDoctor) {
      setSnackbar({ open: true, message: 'Fill name & select doctor', severity: 'warning' });
      return;
    }
    dispatch(saveDraftRequest({ patient: patientName, doctorId: selectedDoctor, notes }));
    setSnackbar({ open: true, message: 'Draft saved!', severity: 'success' });
  };

  const handlePublish = () => {
    if (!patientName || !selectedDoctor) {
      setSnackbar({ open: true, message: 'Fill name & select doctor', severity: 'warning' });
      return;
    }
    dispatch(publishAppointmentRequest({ patient: patientName, doctorId: selectedDoctor, notes }));
    setSnackbar({ open: true, message: 'Appointment published!', severity: 'success' });
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: 2,
        maxWidth: 400,
        margin: 'auto',
        borderRadius: 2,
        backgroundColor: '#fafafa',
        '&:hover': { boxShadow: 6 },
      }}
    >
      <Typography variant="h6" align="center" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Book Appointment
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <Box display="flex" flexDirection="column" gap={2}>
        <TextField
          fullWidth
          size="small"
          label="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        <TextField
          select
          fullWidth
          size="small"
          label="Select Doctor"
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          {doctors.map(doc => (
            <MenuItem key={doc.id} value={doc.id}>
              {doc.name} - {doc.specialty}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          size="small"
          label="Notes"
          multiline
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          fullWidth
          size="small"
          color="primary"
          onClick={handleSaveDraft}
        >
          Save Draft
        </Button>

        <Button
          variant="contained"
          color="success"
          startIcon={<PublishIcon />}
          fullWidth
          size="small"
          onClick={handlePublish}
        >
          Publish
        </Button>
      </Box>

      <Snackbar
        open={snackbar.open || Boolean(error)}
        autoHideDuration={2500}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.open ? snackbar.severity : 'error'} sx={{ width: '100%' }}>
          {snackbar.open ? snackbar.message : error}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default AppointmentForm;
