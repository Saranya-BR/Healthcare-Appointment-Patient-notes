import React, { useState } from 'react';
import {AppBar,Toolbar,Typography,Button,Box,Container,Paper,} from '@mui/material';
import AppointmentForm from './components/AppointmentForm';
import DraftsList from './components/DraftsList';
import MyAppointments from './components/MyAppointments';
import DoctorList from './components/DoctorList';

function App() {
  const [activePage, setActivePage] = useState('doctorPanel');

  // Mapping of page keys to components
  const pages = {
    doctorPanel: <DoctorList />,
    home: <AppointmentForm />,
    drafts: <DraftsList />,
    appointments: <MyAppointments />,
    
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Navbar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Healthcare Dashboard
          </Typography>
          <Button color="inherit" onClick={() => setActivePage('doctorPanel')}>Home</Button>
          <Button color="inherit" onClick={() => setActivePage('home')}>BookAppointment</Button>
          <Button color="inherit" onClick={() => setActivePage('drafts')}>Drafts</Button>
          <Button color="inherit" onClick={() => setActivePage('appointments')}>My Appointments</Button>
          
          
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
          {pages[activePage] || <AppointmentForm />}
        </Paper>
      </Container>
    </Box>
  );
}

export default App;
