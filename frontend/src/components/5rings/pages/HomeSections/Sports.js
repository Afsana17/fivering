import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import SportsCricketIcon from '@mui/icons-material/SportsCricket';
import SportsTennisIcon from '@mui/icons-material/SportsTennis';
import SportsKabaddiIcon from '@mui/icons-material/SportsKabaddi';
import SportsBaseballIcon from '@mui/icons-material/SportsBaseball';
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball';
import SportsVolleyballIcon from '@mui/icons-material/SportsVolleyball';

const Sports = () => {
  const sports = [
    { name: 'Football', icon: <SportsSoccerIcon sx={{ fontSize: 64 }} />, color: '#3B82F6', span: 6 },
    { name: 'Cricket', icon: <SportsCricketIcon sx={{ fontSize: 64 }} />, color: '#F59E0B', span: 3 },
    { name: 'Tennis', icon: <SportsTennisIcon sx={{ fontSize: 64 }} />, color: '#10B981', span: 3 },
    { name: 'Kickboxing', icon: <SportsKabaddiIcon sx={{ fontSize: 64 }} />, color: '#EF4444', span: 3 },
    { name: 'Table Tennis', icon: <SportsBaseballIcon sx={{ fontSize: 64 }} />, color: '#EC4899', span: 3 },
    { name: 'Basketball', icon: <SportsBasketballIcon sx={{ fontSize: 64 }} />, color: '#F97316', span: 3 },
    { name: 'Volleyball', icon: <SportsVolleyballIcon sx={{ fontSize: 64 }} />, color: '#06B6D4', span: 3 },
  ];

  return (
    <Box sx={{ bgcolor: '#0B1120', py: { xs: 12, md: 16 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography variant="h2" fontWeight={900} sx={{ mb: 3 }}>
            Discover Our <span className="text-gradient">Core Sports</span>
          </Typography>
          <Typography variant="h6" color="#94A3B8" sx={{ maxWidth: 700, mx: 'auto' }}>
            Elevate your game with professional-grade facilities and expert coaching precisely tailored for champions.
          </Typography>
        </Box>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(auto-fit, minmax(150px, 1fr))',
            sm: 'repeat(auto-fit, minmax(220px, 1fr))',
            md: 'repeat(auto-fit, minmax(260px, 1fr))'
          },
          gap: { xs: 2, md: 3 },
          justifyContent: 'center'
        }}>
          {sports.map((sport, i) => (
            <Box
              key={sport.name}
              className="glass-panel"
              sx={{
                position: 'relative',
                height: { xs: 200, md: 240 },
                borderRadius: 4,
                overflow: 'hidden',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                background: `radial-gradient(circle at top right, ${sport.color}22 0%, transparent 60%)`,
                '&:hover': {
                  '& .sport-icon': { transform: 'scale(1.1) rotate(5deg)' },
                  borderColor: sport.color,
                  boxShadow: `0 12px 32px ${sport.color}44`
                },
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <Box
                className="sport-icon"
                sx={{
                  position: 'absolute', right: -20, bottom: -20, opacity: 0.15,
                  color: sport.color, transition: 'all 0.5s ease',
                  svg: { width: {xs:100, md:140}, height: {xs:100, md:140} }
                }}
              >
                {sport.icon}
              </Box>
              <Box sx={{ p: { xs: 2, md: 4 }, zIndex: 2 }}>
                <Box sx={{
                  width: { xs: 40, md: 48 }, height: { xs: 40, md: 48 }, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  bgcolor: `${sport.color}22`, color: sport.color, mb: 3
                }}>
                  {React.cloneElement(sport.icon, { sx: { fontSize: { xs: 20, md: 24 } } })}
                </Box>
                <Typography variant="h5" fontWeight={800} sx={{ color: '#F8FAFC', fontSize: { xs: '1.2rem', md: '1.4rem' } }}>
                  {sport.name}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Sports;
