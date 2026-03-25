import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  TextField,
  MenuItem,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  IconButton,
  Tooltip,
  Badge,
  Avatar,
  Stack,
  Paper,
  Tab,
  Tabs,
  Rating,
  Divider,
  alpha,
  styled,
  Switch
} from '@mui/material';
import Layout from '../components/Layout.js';
import {
  CalendarToday,
  LocationOn,
  EmojiEvents,
  Search,
  ConfirmationNumber,
  Stadium,
  ViewModule as ViewModuleIcon,
  CalendarMonth as CalendarIcon,
  Share as ShareIcon,
  BookmarkBorder as BookmarkIcon,
  Bookmark as BookmarkFilledIcon,
  FilterList as FilterListIcon,
  Visibility as VisibilityIcon,
  Group as GroupIcon,
  AccessTime as TimeIcon,
  Map as MapIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import api from '../../../utils/api';

// Styled components
const StyledEventCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 16,
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.06)',
  overflow: 'hidden',
  transition: 'box-shadow 0.2s, transform 0.2s',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
    borderColor: 'rgba(255,255,255,0.2)',
    '& .event-image': {
      transform: 'scale(1.05)'
    }
  }
}));

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sportFilter, setSportFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFilter, setDateFilter] = useState({ from: '', to: '' });
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'calendar'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [openBooking, setOpenBooking] = useState(false);
  const [openQuickView, setOpenQuickView] = useState(false);
  const [savedEvents, setSavedEvents] = useState([]);
  const [bookingData, setBookingData] = useState({
    category: '',
    seatNumber: '',
    mealCombo: false
  });
  const navigate = useNavigate();

  const eventTypes = ['All', 'match', 'tournament', 'workshop', 'camp', 'training'];
  const sports = ['All', 'Cricket', 'Football', 'Basketball', 'Tennis', 'Badminton', 'Swimming', 'Athletics', 'Boxing', 'Wrestling'];

  useEffect(() => {
    fetchEvents();
    loadSavedEvents();
  }, [statusFilter]);

  useEffect(() => {
    filterEvents();
  }, [events, searchTerm, sportFilter, typeFilter, dateFilter]);

  const loadSavedEvents = () => {
    const saved = localStorage.getItem('savedEvents');
    if (saved) {
      setSavedEvents(JSON.parse(saved));
    }
  };

  const toggleSaveEvent = (eventId) => {
    const newSaved = savedEvents.includes(eventId)
      ? savedEvents.filter(id => id !== eventId)
      : [...savedEvents, eventId];
    
    setSavedEvents(newSaved);
    localStorage.setItem('savedEvents', JSON.stringify(newSaved));
  };

  const shareEvent = async (event) => {
    if (navigator.share) {
      await navigator.share({
        title: event.name,
        text: `Join this exciting event: ${event.name}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(
        `Check out this event: ${event.name} - ${window.location.href}`
      );
      alert('Event link copied to clipboard!');
    }
  };

  const openQuickViewDialog = (event) => {
    setSelectedEvent(event);
    setOpenQuickView(true);
  };

  const fetchEvents = async () => {
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      const response = await api.get('/events', { params });
      setEvents(response.data.events || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching events:', error);
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    if (searchTerm) {
      filtered = filtered.filter(e =>
        e.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.venue?.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sportFilter && sportFilter !== 'All') {
      filtered = filtered.filter(e => e.sport === sportFilter);
    }

    if (typeFilter && typeFilter !== 'All') {
      filtered = filtered.filter(e => e.type === typeFilter);
    }

    // Date range filtering
    if (dateFilter.from) {
      filtered = filtered.filter(e => new Date(e.startDate) >= new Date(dateFilter.from));
    }
    if (dateFilter.to) {
      filtered = filtered.filter(e => new Date(e.startDate) <= new Date(dateFilter.to));
    }

    setFilteredEvents(filtered);
  };

  const handleBookTicket = (event) => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedEvent(event);
    setOpenBooking(true);
  };

  const handleConfirmBooking = async () => {
    try {
      const response = await api.post(
        '/tickets',
        {
          eventId: selectedEvent._id,
          ...bookingData
        }
      );
      alert('Ticket booked successfully!');
      setOpenBooking(false);
      setBookingData({ category: '', seatNumber: '', mealCombo: false });
    } catch (error) {
      alert(error.response?.data?.message || 'Booking failed');
    }
  };

  const handleWhatsAppInquiry = (event) => {
    const message = `Hi, I'm interested in the event: ${event.name}`;
    window.open(`https://wa.me/919361301119?text=${encodeURIComponent(message)}`, '_blank');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return '#4caf50';
      case 'ongoing': return '#ff9800';
      case 'completed': return '#9e9e9e';
      default: return '#2196f3';
    }
  };

  return (
    <Layout>
      <Box sx={{ pt: { xs: 10, md: 12 }, bgcolor: 'transparent', minHeight: '100vh' }}>
        {/* Hero Section */}
        <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
          <Box sx={{ maxWidth: 900, mx: 'auto', textAlign: 'center', mb: 8 }}>
            <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '2.5rem', sm: '3rem', md: '4.5rem' }, mb: 3, color: 'text.primary' }}>
              Our{' '}
              <Box component="span" sx={{ position: 'relative', display: 'inline-block', '&::after': { content: '""', position: 'absolute', bottom: 8, left: 0, width: '100%', height: 12, bgcolor: 'rgba(0, 0, 0, 0.1)', zIndex: -1 } }}>
                Events
              </Box>
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ fontSize: '1.25rem' }}>
              Join exciting sports events, tournaments, and workshops
            </Typography>
          </Box>

          {/* Enhanced Filters */}
          <Card elevation={0} sx={{ p: 3, mb: 6, bgcolor: 'background.paper', border: '1px solid', borderColor: 'rgba(255, 255, 255, 0.08)', borderRadius: 3, boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FilterListIcon />
                Event Filters
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tooltip title={viewMode === 'grid' ? 'Calendar View' : 'Grid View'}>
                  <IconButton 
                    onClick={() => setViewMode(viewMode === 'grid' ? 'calendar' : 'grid')}
                    sx={{ 
                      bgcolor: 'primary.main', 
                      color: 'white',
                      '&:hover': { bgcolor: 'primary.dark' }
                    }}
                  >
                    {viewMode === 'grid' ? <CalendarIcon /> : <ViewModuleIcon />}
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
                  }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  select
                  fullWidth
                  label="Sport"
                  value={sportFilter}
                  onChange={(e) => setSportFilter(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  {sports.map((sport) => (
                    <MenuItem key={sport} value={sport}>{sport}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  select
                  fullWidth
                  label="Type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  {eventTypes.map((type) => (
                    <MenuItem key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  type="date"
                  fullWidth
                  label="From Date"
                  value={dateFilter.from}
                  onChange={(e) => setDateFilter(prev => ({ ...prev, from: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <TextField
                  type="date"
                  fullWidth
                  label="To Date"
                  value={dateFilter.to}
                  onChange={(e) => setDateFilter(prev => ({ ...prev, to: e.target.value }))}
                  InputLabelProps={{ shrink: true }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={1}>
                <TextField
                  select
                  fullWidth
                  label="Status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="upcoming">Upcoming</MenuItem>
                  <MenuItem value="ongoing">Live</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                </TextField>
              </Grid>
            </Grid>
            
            {/* Quick Stats */}
            <Box sx={{ display: 'flex', gap: { xs: 2, sm: 3 }, mt: 3, pt: 3, borderTop: 1, borderColor: 'grey.200', flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Badge badgeContent={filteredEvents.length} color="primary">
                  <EmojiEvents color="action" />
                </Badge>
                <Typography variant="body2" color="text.secondary">
                  Events Found
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Badge badgeContent={savedEvents.length} color="secondary">
                  <BookmarkIcon color="action" />
                </Badge>
                <Typography variant="body2" color="text.secondary">
                  Saved Events
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Badge 
                  badgeContent={filteredEvents.filter(e => e.status === 'upcoming').length} 
                  color="success"
                >
                  <CalendarToday color="action" />
                </Badge>
                <Typography variant="body2" color="text.secondary">
                  Upcoming
                </Typography>
              </Box>
            </Box>
          </Card>

          {/* Events Grid */}
          {loading ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <TrendingUpIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">Loading events...</Typography>
            </Box>
          ) : filteredEvents.length === 0 ? (
            <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3 }}>
              <EmojiEvents sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
              <Typography variant="h5" fontWeight={600} gutterBottom>No events found</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Try adjusting your search criteria or check back later for new events.
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<Search />}
                onClick={() => {
                  setSearchTerm('');
                  setSportFilter('');
                  setTypeFilter('');
                  setDateFilter({ from: '', to: '' });
                }}
              >
                Clear Filters
              </Button>
            </Paper>
          ) : (
            <Grid container spacing={4}>
              {filteredEvents.map((event) => (
                <Grid item xs={12} sm={6} md={4} key={event._id}>
                  <StyledEventCard className="glass-panel">
                    <Box sx={{ position: 'relative', overflow: 'hidden', height: 280, flexShrink: 0 }}>
                      {event.images && event.images[0] ? (
                        <CardMedia
                          component="img"
                          image={event.images[0]}
                          alt={event.name}
                          className="event-image"
                          sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                        />
                      ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', bgcolor: 'grey.100' }}>
                          <EmojiEvents sx={{ fontSize: 64, color: 'grey.400' }} />
                        </Box>
                      )}
                      
                      {/* Status Badge */}
                      <Chip
                        label={event.status || 'upcoming'}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          bgcolor: getStatusColor(event.status),
                          color: 'white',
                          fontWeight: 600,
                          textTransform: 'capitalize'
                        }}
                      />
                      
                      {/* Sport Badge */}
                      {event.sport && (
                        <Chip
                          label={event.sport}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
                            bgcolor: 'rgba(255,255,255,0.9)',
                            fontWeight: 600,
                            backdropFilter: 'blur(8px)'
                          }}
                        />
                      )}
                      
                      {/* Action Buttons */}
                      <Box sx={{ position: 'absolute', top: 12, right: 60, display: 'flex', gap: 0.5 }}>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSaveEvent(event._id);
                          }}
                          sx={{ bgcolor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
                        >
                          {savedEvents.includes(event._id) ? 
                            <BookmarkFilledIcon fontSize="small" color="primary" /> : 
                            <BookmarkIcon fontSize="small" />
                          }
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            shareEvent(event);
                          }}
                          sx={{ bgcolor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
                        >
                          <ShareIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                    
                    <CardContent sx={{ flexGrow: 1, p: { xs: 2.5, sm: 3.5 } }}>
                      <Typography variant="h6" fontWeight={800} sx={{ mb: 1.5, minHeight: 48, lineHeight: 1.3, color: '#F8FAFC' }}>
                        {event.name}
                      </Typography>
                      
                      {/* Event Details */}
                      <Stack spacing={1.5} sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarToday sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {new Date(event.startDate).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <TimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {new Date(event.startDate).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary" noWrap>
                            {event.venue?.name || 'TBA'}
                          </Typography>
                        </Box>
                        
                        {event.type && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Stadium sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                              {event.type}
                            </Typography>
                          </Box>
                        )}
                        
                        {event.maxParticipants && (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <GroupIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                              Max: {event.maxParticipants} participants
                            </Typography>
                          </Box>
                        )}
                      </Stack>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h5" fontWeight={900} sx={{ color: 'text.primary' }}>
                          {event.ticketCategories?.length > 0 ? `₹${Math.min(...event.ticketCategories.map(c => c.price)).toLocaleString()}` : 'Free'}
                        </Typography>
                        {event.registrationCount && (
                          <Chip 
                            label={`${event.registrationCount} registered`}
                            size="small"
                            color="primary"
                            variant="outlined"
                          />
                        )}
                      </Box>
                    </CardContent>
                    
                    <CardActions sx={{ p: { xs: 2, sm: 3 }, pt: 0, display: 'flex', gap: 1.5 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => openQuickViewDialog(event)}
                        sx={{
                          display: { xs: 'none', sm: 'flex' },
                          borderColor: 'rgba(255,255,255,0.1)',
                          color: '#CBD5E1',
                          borderRadius: 2,
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          px: 2,
                          whiteSpace: 'nowrap',
                          '&:hover': { borderColor: '#fff', color: '#fff', bgcolor: 'transparent' },
                        }}
                      >
                        Details
                      </Button>
                      
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<ConfirmationNumber sx={{ fontSize: { xs: 18, sm: 20 } }} />}
                        onClick={() => handleBookTicket(event)}
                        disabled={event.status === 'completed'}
                        sx={{
                          flexGrow: 1,
                          bgcolor: '#3B82F6',
                          color: '#fff',
                          fontWeight: 700,
                          borderRadius: 2,
                          fontSize: { xs: '0.85rem', sm: '0.9rem' },
                          px: { xs: 2.5, sm: 3 },
                          py: { xs: 0.8, sm: 1 },
                          whiteSpace: 'nowrap',
                          transition: 'all 0.2s',
                          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
                          '&:hover': { bgcolor: '#2563EB', transform: 'translateY(-2px)', boxShadow: '0 8px 16px rgba(59, 130, 246, 0.6)' },
                          '&:disabled': { bgcolor: 'rgba(255,255,255,0.05)', color: '#64748b' }
                        }}
                      >
                        {event.status === 'completed' ? 'Ended' : 'Book Now'}
                      </Button>
                      
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleWhatsAppInquiry(event)}
                        sx={{
                          minWidth: 44,
                          borderColor: 'rgba(37,211,102,0.3)',
                          color: '#25D366',
                          borderRadius: 2,
                          '&:hover': {
                            borderColor: '#25D366',
                            bgcolor: 'rgba(37, 211, 102, 0.1)'
                          }
                        }}
                      >
                        <WhatsAppIcon fontSize="small" />
                      </Button>
                    </CardActions>
                  </StyledEventCard>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Quick View Dialog */}
      <Dialog 
        open={openQuickView} 
        onClose={() => setOpenQuickView(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, overflow: 'hidden', backgroundImage: 'none', border: '1px solid rgba(255,255,255,0.08)' }
        }}
      >
        {selectedEvent && (
          <Box sx={{ bgcolor: '#0B1120' }}>
            {/* Header Image */}
            <Box sx={{ position: 'relative', height: 240, overflow: 'hidden' }}>
              {selectedEvent.images?.[0] ? (
                <img
                  src={selectedEvent.images[0]}
                  alt={selectedEvent.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Box sx={{ width: '100%', height: '100%', bgcolor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <EmojiEvents sx={{ fontSize: 80, color: '#475569' }} />
                </Box>
              )}
              
              <IconButton
                onClick={() => setOpenQuickView(false)}
                size="small"
                sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', '&:hover': { bgcolor: 'rgba(0,0,0,0.65)' } }}
              >
                ✕
              </IconButton>
            </Box>
            
            <DialogContent sx={{ pt: 3, bgcolor: '#0B1120', px: { xs: 2.5, sm: 4 } }}>
              {/* Header Row */}
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: { xs: 1, sm: 0 }, mb: 1.5 }}>
                <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.25rem', sm: '1.4rem' }, color: '#F8FAFC', pr: { xs: 0, sm: 2 }, lineHeight: 1.3 }}>
                  {selectedEvent.name}
                </Typography>
                <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', color: '#F8FAFC', whiteSpace: 'nowrap' }}>
                  {selectedEvent.ticketCategories?.length > 0 ? `₹${Math.min(...selectedEvent.ticketCategories.map(c => c.price)).toLocaleString()}` : 'Free'}
                </Typography>
              </Box>

              {/* Chips */}
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2.5 }}>
                <Chip label={selectedEvent.status} size="small" sx={{ bgcolor: getStatusColor(selectedEvent.status), color: 'white', fontWeight: 700, textTransform: 'capitalize' }} />
                {selectedEvent.sport && (
                  <Chip label={selectedEvent.sport} size="small" sx={{ bgcolor: '#dcfce7', color: '#16a34a', fontWeight: 700 }} />
                )}
                {selectedEvent.type && (
                  <Chip label={selectedEvent.type} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.08)', color: '#CBD5E1', fontWeight: 600, textTransform: 'capitalize' }} />
                )}
              </Box>

              {/* Description */}
              <Typography sx={{ color: '#94A3B8', lineHeight: 1.7, mb: 3, fontSize: '0.95rem' }}>
                {selectedEvent.description || 'No description available for this event.'}
              </Typography>

              {/* Details Box */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <Box sx={{ mt: 0.5 }}><CalendarToday sx={{ fontSize: 20, color: '#3B82F6' }} /></Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#F8FAFC' }}>
                      {new Date(selectedEvent.startDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </Typography>
                    <Typography sx={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                      {new Date(selectedEvent.startDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <Box sx={{ mt: 0.5 }}><LocationOn sx={{ fontSize: 20, color: '#ef4444' }} /></Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#F8FAFC' }}>
                      {selectedEvent.venue?.name || 'TBA'}
                    </Typography>
                    <Typography sx={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                      {selectedEvent.venue?.address ? Object.values(selectedEvent.venue.address).filter(val => val && typeof val === 'string').join(', ') : 'Address will be provided'}
                    </Typography>
                  </Box>
                </Box>
                
                {selectedEvent.maxParticipants && (
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <Box sx={{ mt: 0.5 }}><GroupIcon sx={{ fontSize: 20, color: '#f59e0b' }} /></Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: '#F8FAFC' }}>
                        {selectedEvent.maxParticipants} Max Capacity
                      </Typography>
                      <Typography sx={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                        {selectedEvent.registrationCount || 0} already registered
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Box>

              {/* Features */}
              {selectedEvent.features && (
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: '#94A3B8', letterSpacing: 1, textTransform: 'uppercase', mb: 1.5 }}>Features</Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedEvent.features.split(',').map((f, i) => (
                      <Chip key={i} label={f.trim()} size="small" sx={{ bgcolor: 'rgba(255,255,255,0.05)', color: '#CBD5E1' }} />
                    ))}
                  </Box>
                </Box>
              )}
            </DialogContent>
            
            <DialogActions sx={{ px: { xs: 2.5, sm: 4 }, pb: 4, pt: 1, bgcolor: '#0B1120', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<ConfirmationNumber />}
                onClick={() => {
                  setOpenQuickView(false);
                  handleBookTicket(selectedEvent);
                }}
                disabled={selectedEvent.status === 'completed'}
                sx={{
                  bgcolor: '#3B82F6',
                  color: '#fff',
                  borderRadius: 3,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  m: '0 !important',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
                  '&:hover': { bgcolor: '#2563EB', boxShadow: '0 8px 16px rgba(59, 130, 246, 0.5)' },
                  '&:disabled': { bgcolor: 'rgba(255,255,255,0.05)', color: '#64748b', boxShadow: 'none' }
                }}
              >
                {selectedEvent.status === 'completed' ? 'Event Ended' : 'Book Tickets'}
              </Button>
              
              <Box sx={{ display: 'flex', gap: 1.5, width: '100%', m: '0 !important' }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => toggleSaveEvent(selectedEvent._id)}
                  startIcon={savedEvents.includes(selectedEvent._id) ? <BookmarkFilledIcon /> : <BookmarkIcon />}
                  sx={{ borderColor: 'rgba(255,255,255,0.1)', color: savedEvents.includes(selectedEvent._id) ? '#3B82F6' : '#94A3B8', borderRadius: 3, py: 1, fontSize: '0.9rem', fontWeight: 600, '&:hover': { borderColor: 'rgba(255,255,255,0.25)', bgcolor: 'rgba(255,255,255,0.05)', color: '#F8FAFC' } }}
                >
                  Save
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => shareEvent(selectedEvent)}
                  startIcon={<ShareIcon />}
                  sx={{ borderColor: 'rgba(255,255,255,0.1)', color: '#94A3B8', borderRadius: 3, py: 1, fontSize: '0.9rem', fontWeight: 600, '&:hover': { borderColor: 'rgba(255,255,255,0.25)', bgcolor: 'rgba(255,255,255,0.05)', color: '#F8FAFC' } }}
                >
                  Share
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<WhatsAppIcon />}
                  onClick={() => handleWhatsAppInquiry(selectedEvent)}
                  sx={{ borderColor: 'rgba(37,211,102,0.3)', color: '#25D366', borderRadius: 3, py: 1, fontSize: '0.9rem', fontWeight: 600, '&:hover': { borderColor: '#25D366', bgcolor: 'rgba(37,211,102,0.1)' } }}
                >
                  WhatsApp
                </Button>
              </Box>
            </DialogActions>
          </Box>
        )}
      </Dialog>

      {/* Enhanced Booking Dialog */}
      <Dialog 
        open={openBooking} 
        onClose={() => setOpenBooking(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 }
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Book Your Ticket
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {selectedEvent?.name}
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pb: 2 }}>
          {selectedEvent && (
            <Box sx={{ mb: 3 }}>
              <Paper sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Event Date</Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {new Date(selectedEvent.startDate).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary">Venue</Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {selectedEvent.venue?.name || 'TBA'}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          )}
          
          <Box sx={{ pt: 2 }}>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Ticket Category</InputLabel>
              <Select
                value={bookingData.category}
                label="Ticket Category"
                onChange={(e) => setBookingData({ ...bookingData, category: e.target.value })}
              >
                {selectedEvent?.ticketCategories?.map((cat) => (
                  <MenuItem key={cat._id || cat.name} value={cat.name}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <Typography>{cat.name}</Typography>
                      <Typography fontWeight={600}>₹{cat.price}</Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="Seat Number (optional)"
              value={bookingData.seatNumber}
              onChange={(e) => setBookingData({ ...bookingData, seatNumber: e.target.value })}
              placeholder="e.g., A12, B5"
              sx={{ mb: 3 }}
            />
            
            <Paper sx={{ p: 2, bgcolor: 'primary.50', border: 1, borderColor: 'primary.200' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" fontWeight={600}>
                    Meal Combo Add-on
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Includes snacks and beverages (+₹200)
                  </Typography>
                </Box>
                <Switch
                  checked={bookingData.mealCombo}
                  onChange={(e) => setBookingData({ ...bookingData, mealCombo: e.target.checked })}
                />
              </Box>
            </Paper>
            
            {bookingData.category && (
              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>
                  Booking Summary
                </Typography>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2">
                      {bookingData.category} Ticket
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      ₹{selectedEvent?.ticketCategories?.find(c => c.name === bookingData.category)?.price || 0}
                    </Typography>
                  </Box>
                  {bookingData.mealCombo && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Meal Combo</Typography>
                      <Typography variant="body2" fontWeight={600}>₹200</Typography>
                    </Box>
                  )}
                  <Divider />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body1" fontWeight={700}>Total</Typography>
                    <Typography variant="body1" fontWeight={700}>
                      ₹{((selectedEvent?.ticketCategories?.find(c => c.name === bookingData.category)?.price || 0) + (bookingData.mealCombo ? 200 : 0)).toLocaleString()}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            )}
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setOpenBooking(false)} 
            size="large"
            sx={{ color: 'text.secondary' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmBooking}
            disabled={!bookingData.category}
            size="large"
            sx={{
              bgcolor: 'background.paper',
              minWidth: 140,
              fontWeight: 600,
              borderRadius: 2,
              '&:hover': { bgcolor: '#2a2a2a' }
            }}
          >
            Confirm Booking
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default Events;
