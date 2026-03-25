import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';

const teamMembers = [
  { name: "Ashok Kumar H", role: "Founder & CEO", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face", description: "Visionary leader with 15+ years in sports management" },
  { name: "Suriyaraaj K", role: "Technical Director", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face", description: "Sports technology expert and former national athlete" },
  { name: "Rishi Kumar", role: "Operations Manager", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face", description: "Ensuring seamless operations and athlete satisfaction" }
];

const Team = () => {
  return (
    <Box sx={{ bgcolor: '#0B1120', py: { xs: 12, md: 16 } }}>
      <Container maxWidth="lg">
        <Typography variant="h2" fontWeight={900} textAlign="center" color="#F8FAFC" sx={{ mb: 2 }}>
          Meet The <span style={{ color: '#F59E0B' }}>Visionaries</span>
        </Typography>
        <Typography variant="h6" color="#94A3B8" textAlign="center" sx={{ mb: 10 }}>
          The passionate leaders driving the future of multi-sports technology and athletic excellence.
        </Typography>

        <Grid container spacing={6} justifyContent="center">
          {teamMembers.map((member) => (
            <Grid item xs={12} sm={6} md={4} key={member.name}>
              <Box className="glass-panel" sx={{ borderRadius: 6, overflow: 'hidden', textAlign: 'center', transition: 'transform 0.3s ease', '&:hover': { transform: 'translateY(-10px)', '& .member-img': { transform: 'scale(1.1)' } } }}>
                <Box sx={{ overflow: 'hidden', height: 280, position: 'relative' }}>
                  <img src={member.avatar} alt={member.name} className="member-img" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} />
                  <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #0B1120 0%, transparent 80%)' }} />
                </Box>
                <Box sx={{ p: 4, pt: 2 }}>
                  <Typography variant="h5" fontWeight={800} color="#F8FAFC" sx={{ mb: 0.5 }}>{member.name}</Typography>
                  <Typography variant="subtitle1" fontWeight={600} color="#F59E0B" sx={{ mb: 2 }}>{member.role}</Typography>
                  <Typography variant="body2" color="#94A3B8" lineHeight={1.8}>{member.description}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Team;
