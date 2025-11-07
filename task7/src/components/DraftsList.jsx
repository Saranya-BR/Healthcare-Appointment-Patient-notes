import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Card, CardContent, Typography, Button, Grid, Snackbar, Alert } from '@mui/material';
import { publishAppointmentRequest, removeDraft } from '../store/actions/appointmentsActions';

const DraftsList = () => {
  const drafts = useSelector(state => state.appointments.drafts);
  const dispatch = useDispatch();
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handlePublishDraft = (draft) => {
    dispatch(publishAppointmentRequest(draft));
    setSnackbar({ open: true, message: 'Draft published successfully!', severity: 'success' });
  };

  const handleRemoveDraft = (index) => {
    dispatch(removeDraft(index));
    setSnackbar({ open: true, message: 'Draft removed!', severity: 'info' });
  };

  return (
    <Box p={2}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        Drafts
      </Typography>

      {drafts.length === 0 && (
        <Typography variant="body2" color="text.secondary">
          No drafts saved yet.
        </Typography>
      )}

      <Grid container spacing={2}>
        {drafts.map((draft, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                p: 1.5,
                borderRadius: 2,
                transition: '0.3s',
                '&:hover': { boxShadow: 6, transform: 'scale(1.02)' },
              }}
            >
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                  Patient: {draft.patient}
                </Typography>
                <Typography variant="body2">Doctor ID: {draft.doctorId}</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Notes: {draft.notes || 'No notes'}
                </Typography>

                <Box display="flex" gap={1} flexWrap="wrap">
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={() => handlePublishDraft(draft)}
                  >
                    Publish
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleRemoveDraft(index)}
                  >
                    Remove
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Snackbar for actions */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2500}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DraftsList;
