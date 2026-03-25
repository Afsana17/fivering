import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Collapse } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const Services = () => {
  const [expanded, setExpanded] = useState('indoor');
  
  const indoor = ['Football', 'Box Cricket', 'Kickboxing', 'Mini Gym', 'Table Tennis', 'Tennis'];
  const outdoor = ['Cricket', 'Silambam', 'Archery'];
  const upcoming = ['Kalari', 'Adimurai', 'Cricket Nets', 'Volleyball', 'Kabaddi', 'Karate'];

  const FaqItem = ({ id, title, items, isUpcoming = false }) => {
    const isExpanded = expanded === id;
    return (
      <Box className="glass-panel" sx={{ mb: 2, borderRadius: 3, overflow: 'hidden' }}>
        <Box 
          onClick={() => setExpanded(isExpanded ? false : id)}
          sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', bgcolor: isExpanded ? 'rgba(255,255,255,0.05)' : 'transparent', '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' }, transition: 'all 0.3s ease' }}
        >
          <Typography variant="h5" fontWeight={700} color={isUpcoming ? '#94A3B8' : '#F8FAFC'}>{title}</Typography>
          <KeyboardArrowDownIcon sx={{ color: '#F8FAFC', transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s ease' }} />
        </Box>
        <Collapse in={isExpanded}>
          <Box sx={{ p: 3, pt: 0 }}>
            <Grid container spacing={2}>
              {items.map(item => (
                <Grid item xs={6} sm={4} md={3} key={item}>
                  <Box sx={{
                    p: 2, borderRadius: 2, textAlign: 'center', border: '1px solid',
                    borderColor: isUpcoming ? 'rgba(255,255,255,0.05)' : 'rgba(59, 130, 246, 0.3)',
                    bgcolor: isUpcoming ? 'transparent' : 'rgba(59, 130, 246, 0.05)',
                    color: isUpcoming ? '#64748B' : '#E2E8F0', fontWeight: 600,
                    '&:hover': { bgcolor: isUpcoming ? 'rgba(255,255,255,0.02)' : 'rgba(59, 130, 246, 0.15)', borderColor: isUpcoming ? 'rgba(255,255,255,0.1)' : '#3B82F6' },
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}>
                    {item}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Collapse>
      </Box>
    );
  };

  return (
    <Box sx={{ bgcolor: '#0B1120', py: { xs: 12, md: 16 } }}>
      <Container maxWidth="md">
        <Typography variant="h2" fontWeight={900} textAlign="center" color="#F8FAFC" sx={{ mb: 2 }}>
          Our <span style={{ color: '#3B82F6' }}>Services</span>
        </Typography>
        <Typography variant="h6" color="#94A3B8" textAlign="center" sx={{ mb: 8, maxWidth: 600, mx: 'auto' }}>
          Comprehensive sports facilities tailored to maximize athletic potential.
        </Typography>

        <FaqItem id="indoor" title="Indoor Services" items={indoor} />
        <FaqItem id="outdoor" title="Outdoor Services" items={outdoor} />
        <FaqItem id="upcoming" title="Upcoming Facilities" items={upcoming} isUpcoming={true} />
      </Container>
    </Box>
  );
};

export default Services;
