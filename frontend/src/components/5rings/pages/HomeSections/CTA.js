import React from 'react';
import { Box, Container, Typography, Grid, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import VisibilityIcon from '@mui/icons-material/Visibility';

const CTA = () => {
  return (
    <Box sx={{ bgcolor: '#0B1120', py: { xs: 12, md: 20 }, position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Glow */}
      <Box sx={{ position: 'absolute', top: '50%', left: '50%', width: '100%', height: '100%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 60%)', zIndex: 0, pointerEvents: 'none' }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
        <Grid container spacing={4} sx={{ mb: 16 }}>
          <Grid item xs={12} md={6}>
            <Box className="glass-panel" sx={{ p: { xs: 5, md: 8 }, borderRadius: 6, height: '100%', borderTop: '4px solid #3B82F6' }}>
              <VisibilityIcon sx={{ fontSize: 48, color: '#3B82F6', mb: 4 }} />
              <Typography variant="h3" fontWeight={900} color="#F8FAFC" sx={{ mb: 3 }}>Our Vision</Typography>
              <Typography variant="h6" color="#94A3B8" lineHeight={1.8}>
                To become India's most trusted multi-sports organization, creating a holistic ecosystem that nurtures athletic talent, promotes wellness, and leverages technology to revolutionize the sports and fitness industry.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box className="glass-panel" sx={{ p: { xs: 5, md: 8 }, borderRadius: 6, height: '100%', borderTop: '4px solid #F59E0B' }}>
              <TrackChangesIcon sx={{ fontSize: 48, color: '#F59E0B', mb: 4 }} />
              <Typography variant="h3" fontWeight={900} color="#F8FAFC" sx={{ mb: 3 }}>Our Mission</Typography>
              <Typography variant="h6" color="#94A3B8" lineHeight={1.8}>
                To provide world-class sports facilities and technology-driven solutions that make quality athletic training accessible to everyone, fostering a dedicated community of champions and promoting a profoundly healthy lifestyle.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h2" fontWeight={900} color="#F8FAFC" sx={{ mb: 4, letterSpacing: -1 }}>
            Ready to <span className="text-gradient">Transform</span> Your Athletic Journey?
          </Typography>
          <Typography variant="h6" color="#94A3B8" sx={{ maxWidth: 600, mx: 'auto', mb: 6 }}>
            Join thousands of specialized athletes who are already training, competing, and growing at 5RINGS.
          </Typography>
          <Button 
            component={RouterLink} 
            to="/sports" 
            variant="contained" 
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{ px: 6, py: 2.5, fontSize: '1.2rem', borderRadius: 8, background: 'linear-gradient(to right, #3B82F6, #60A5FA)', boxShadow: '0 12px 32px rgba(59, 130, 246, 0.4)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 16px 48px rgba(59, 130, 246, 0.6)' } }}
          >
            Start Training Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;
