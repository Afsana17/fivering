import React from 'react';
import { Box, Container, Typography, Grid, Card, Button } from '@mui/material';
import Layout from '../components/Layout.js';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const Contact = () => {
  const WHATSAPP_NUMBER = '919876543210';

  const contacts = [
    { icon: <PhoneIcon sx={{ fontSize: 32 }} />, title: 'Phone', value: '+91 9876543210', href: 'tel:+919876543210' },
    { icon: <EmailIcon sx={{ fontSize: 32 }} />, title: 'Email', value: 'info@5rings.in', href: 'mailto:info@5rings.in' },
    { icon: <AccessTimeIcon sx={{ fontSize: 32 }} />, title: 'Hours', value: 'Mon-Sun: 6 AM - 10 PM', href: null }
  ];

  return (
    <Layout>
      <Box sx={{ pt: { xs: 10, md: 12 }, bgcolor: '#0B1120', minHeight: '100vh' }}>
        <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
          {/* Hero */}
          <Box sx={{ maxWidth: 900, mx: 'auto', textAlign: 'center', mb: 10, px: { xs: 2, md: 0 } }}>
            <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '2.5rem', sm: '3rem', md: '4.5rem' }, mb: 3, color: '#F8FAFC' }}>
              Get in{' '}
              <span className="text-gradient">Touch</span>
            </Typography>
            <Typography variant="h5" color="#94A3B8" sx={{ fontSize: '1.25rem' }}>
              Ready to start your sports journey? We're here to help!
            </Typography>
          </Box>

          {/* WhatsApp CTA */}
          <Card elevation={0} className="glass-panel" sx={{ p: { xs: 3, md: 6 }, mb: 8, textAlign: 'center', borderRadius: 6, borderTop: '4px solid #25D366' }}>
            <WhatsAppIcon sx={{ fontSize: 64, color: '#25D366', mb: 2 }} />
            <Typography variant="h3" fontWeight={900} sx={{ mb: 2, color: '#F8FAFC', fontSize: { xs: '2rem', md: '3rem' } }}>
              Chat with Us on WhatsApp
            </Typography>
            <Typography variant="body1" color="#E2E8F0" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
              The fastest way to reach us! Get instant responses to your queries about facilities, bookings, and programs.
            </Typography>
            <Button variant="contained" size="large" startIcon={<WhatsAppIcon />} href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" sx={{ bgcolor: '#25D366', color: 'white', px: { xs: 3, md: 6 }, py: 2, fontSize: { xs: '1rem', md: '1.1rem' }, borderRadius: 4, textTransform: 'none', '&:hover': { bgcolor: '#1FAF56', transform: 'translateY(-2px)' }, transition: 'all 0.3s' }}>
              Start Conversation
            </Button>
          </Card>

          {/* Other Contact Methods */}
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {contacts.map((contact) => (
              <Grid item xs={12} md={4} key={contact.title}>
                <Card elevation={0} className="glass-panel" sx={{ p: 4, textAlign: 'center', height: '100%', borderRadius: 4, '&:hover': { borderColor: '#3B82F6', transform: 'translateY(-4px)' }, transition: 'all 0.3s ease' }}>
                  <Box sx={{ color: '#3B82F6', mb: 2 }}>{contact.icon}</Box>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1, color: '#F8FAFC' }}>{contact.title}</Typography>
                  {contact.href ? (
                    <Typography component="a" href={contact.href} variant="body1" sx={{ color: '#60A5FA', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                      {contact.value}
                    </Typography>
                  ) : (
                    <Typography variant="body1" color="#94A3B8">{contact.value}</Typography>
                  )}
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Location */}
          <Card elevation={0} className="glass-panel" sx={{ p: { xs: 3, md: 6 }, borderRadius: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOnIcon sx={{ fontSize: 32, color: '#F59E0B', mr: 2 }} />
              <Typography variant="h4" fontWeight={900} color="#F8FAFC">
                Our Location
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ mb: 1, color: '#E2E8F0' }}>
              FIVERINGS SPORTS PVT LTD
            </Typography>
            <Typography variant="body1" color="#94A3B8">
              Chennai, Tamil Nadu, India
            </Typography>
          </Card>
        </Container>
      </Box>
    </Layout>
  );
};

export default Contact;
