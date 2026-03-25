import React from 'react';
import { Box, Container, Typography, Stack, alpha } from '@mui/material';

const milestones = [
  { year: '2018', title: 'Sports Industry Entry', description: 'Started our journey with a vision to transform athletic training.' },
  { year: '2021', title: 'Philosophy Established', description: 'Formulated our core philosophy centered on inclusive sports access.' },
  { year: '2024', title: 'Multi Sports Facility', description: 'Inaugurated our state-of-the-art multi-sports facility.' },
  { year: '2025', title: 'Sports Tech Initiative', description: 'Launched cutting-edge technology solutions for management.' },
];

const Journey = () => {
  return (
    <Box sx={{ py: { xs: 12, md: 16 }, position: 'relative', bgcolor: '#0B1120' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography variant="h2" fontWeight={900} sx={{ color: '#F8FAFC', mb: 2 }}>
            Our <span style={{ color: '#F59E0B' }}>Journey</span>
          </Typography>
          <Typography variant="h6" color="#94A3B8" sx={{ maxWidth: 700, mx: 'auto' }}>
            From a vision to a multi-sports empire, discover the milestones that shaped 5RINGS.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          <Box sx={{
            display: { xs: 'none', md: 'block' }, position: 'absolute', left: '50%', top: 0, bottom: 0,
            width: 2, bgcolor: 'rgba(255,255,255,0.1)', transform: 'translateX(-50%)'
          }} />

          <Stack spacing={8}>
            {milestones.map((milestone, index) => (
              <Box key={milestone.year} sx={{
                position: 'relative', display: 'flex', gap: 4, alignItems: 'center',
                flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' }
              }}>
                <Box sx={{ flex: 1, textAlign: { xs: 'center', md: index % 2 === 0 ? 'right' : 'left' } }}>
                  <Box className="glass-panel" sx={{ p: 4, borderRadius: 4, display: 'inline-block', maxWidth: 500, width: '100%', textAlign: 'left' }}>
                    <Typography variant="h4" fontWeight={800} color="#3B82F6" sx={{ mb: 1 }}>{milestone.year}</Typography>
                    <Typography variant="h5" fontWeight={700} color="#F8FAFC" sx={{ mb: 2 }}>{milestone.title}</Typography>
                    <Typography variant="body1" color="#94A3B8">{milestone.description}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                  <Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: '#F59E0B', border: '4px solid #0B1120', boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.2)' }} />
                </Box>
                <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }} />
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Journey;
