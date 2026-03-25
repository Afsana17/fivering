import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import GroupsIcon from '@mui/icons-material/Groups';
import ShieldIcon from '@mui/icons-material/Shield';
import ScheduleIcon from '@mui/icons-material/Schedule';
import WifiIcon from '@mui/icons-material/Wifi';
import LocalParkingIcon from '@mui/icons-material/LocalParking';

const facilities = [
  { icon: <FitnessCenterIcon sx={{ fontSize: 32 }} />, title: 'World-Class Equipment', description: 'Professional-grade sports equipment and premium training facilities.' },
  { icon: <GroupsIcon sx={{ fontSize: 32 }} />, title: 'Expert Coaching', description: 'Certified coaches and trainers providing personalized athletic guidance.' },
  { icon: <ShieldIcon sx={{ fontSize: 32 }} />, title: 'Safety First', description: 'Comprehensive safety measures, secure infrastructure, and first-aid.' },
  { icon: <ScheduleIcon sx={{ fontSize: 32 }} />, title: 'Flexible Hours', description: 'Extended operating schedules to seamlessly fit your busy lifestyle.' },
  { icon: <WifiIcon sx={{ fontSize: 32 }} />, title: 'Smart Facilities', description: 'Tech-enabled booking, modern analytics, and training tracking systems.' },
  { icon: <LocalParkingIcon sx={{ fontSize: 32 }} />, title: 'Ample Parking', description: 'Safe, convenient, and spacious parking infrastructure for all visitors.' }
];

const Facilities = () => {
  return (
    <Box sx={{ bgcolor: '#0B1120', py: { xs: 12, md: 16 } }}>
      <Container maxWidth="xl">
        <Typography variant="h2" fontWeight={900} textAlign="center" color="#F8FAFC" sx={{ mb: 3 }}>
          Premium <span style={{ color: '#3B82F6' }}>Infrastructure</span>
        </Typography>
        <Typography variant="h6" color="#94A3B8" textAlign="center" sx={{ maxWidth: 700, mx: 'auto', mb: 10 }}>
          Experience world-class amenities uniquely designed for optimal athletic performance, recovery, and comfort.
        </Typography>

        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Grid container spacing={3} justifyContent="center" alignItems="stretch">
            {facilities.map((fac) => (
              <Grid item xs={12} sm={6} md={4} key={fac.title}>
                <Box className="glass-panel" sx={{ p: 4, height: '100%', borderRadius: 4, display: 'flex', flexDirection: 'column', transition: 'all 0.4s ease', '&:hover': { transform: 'translateY(-8px)', borderColor: 'rgba(59, 130, 246, 0.5)', '& .icon-box': { bgcolor: '#3B82F6', color: '#fff', transform: 'scale(1.1) rotate(5deg)' } } }}>
                  <Box className="icon-box" sx={{ width: 64, height: 64, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', mb: 3, transition: 'all 0.4s ease' }}>
                    {fac.icon}
                  </Box>
                  <Typography variant="h5" fontWeight={800} color="#F8FAFC" sx={{ mb: 1.5 }}>{fac.title}</Typography>
                  <Typography variant="body1" color="#94A3B8" lineHeight={1.8}>{fac.description}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Facilities;
