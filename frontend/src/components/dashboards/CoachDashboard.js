import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Badge,
  Stack,
  Avatar,
  LinearProgress,
  Tooltip,
} from '@mui/material';
import {
  FitnessCenter as FitnessCenterIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Assessment as AssessmentIcon,
  Notifications as BellIcon,
  People as PeopleIcon,
  Star as StarIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';
import api from '../../utils/api';
import { useNotifications } from '../../context/NotificationContext';
import NotificationsPanel from '../shared/NotificationsPanel';

function CoachDashboard() {
  const [tabValue, setTabValue] = useState(0);
  const { unreadCount, markAllRead } = useNotifications();
  useEffect(() => { if (tabValue === 3) markAllRead(); }, [tabValue, markAllRead]);
  const [programs, setPrograms] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [currentProgram, setCurrentProgram] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    sport: '',
    level: 'beginner',
    duration: {
      weeks: '',
      sessionsPerWeek: '',
      hoursPerSession: '',
    },
    price: '',
    maxStudents: '',
    schedule: [],
    venue: '',
  });

  useEffect(() => {
    loadPrograms();
    loadEnrollments();
  }, []);

  const loadPrograms = async () => {
    try {
      const response = await api.get('/coach/programs');
      setPrograms(response.data.programs);
    } catch (error) {
      console.error('Failed to load programs:', error);
    }
  };

  const loadEnrollments = async () => {
    try {
      const response = await api.get('/coach/enrollments');
      setEnrollments(response.data.enrollments);
    } catch (error) {
      console.error('Failed to load enrollments:', error);
    }
  };

  const handleSaveProgram = async () => {
    try {
      if (currentProgram) {
        await api.put(`/programs/${currentProgram._id}`, formData);
      } else {
        await api.post('/programs', formData);
      }
      setOpenDialog(false);
      loadPrograms();
      resetForm();
    } catch (error) {
      console.error('Failed to save program:', error);
    }
  };

  const resetForm = () => {
    setCurrentProgram(null);
    setFormData({
      title: '',
      description: '',
      sport: '',
      level: 'beginner',
      duration: {
        weeks: '',
        sessionsPerWeek: '',
        hoursPerSession: '',
      },
      price: '',
      maxStudents: '',
      schedule: [],
      venue: '',
    });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
      {/* Hero Header */}
      <Card elevation={0} sx={{ mb: 4, background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)', color: 'white', borderRadius: 3, overflow: 'hidden', position: 'relative' }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ width: 52, height: 52, bgcolor: 'rgba(255,255,255,0.12)', fontSize: 26 }}>🏋️</Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.2 }}>Coach Dashboard</Typography>
                <Typography variant="body2" sx={{ opacity: 0.65, mt: 0.5 }}>Manage programs · Track students · Build champions</Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => { resetForm(); setOpenDialog(true); }}
              sx={{ bgcolor: 'white', color: '#0f172a', fontWeight: 700, textTransform: 'none', px: 3, py: 1.2, borderRadius: 2, boxShadow: 'none', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
            >
              New Program
            </Button>
          </Box>
        </CardContent>
        <Box sx={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', bottom: -60, right: 80, width: 120, height: 120, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />
      </Card>

      {/* Stats */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {[
          { label: 'Programs', value: programs.length, icon: <FitnessCenterIcon sx={{ fontSize: 22 }} />, color: '#6366f1' },
          { label: 'Total Students', value: programs.reduce((s, p) => s + p.enrolled, 0), icon: <PeopleIcon sx={{ fontSize: 22 }} />, color: '#10b981' },
          { label: 'Active Enrollments', value: enrollments.filter(e => e.status === 'active').length, icon: <TrendingUpIcon sx={{ fontSize: 22 }} />, color: '#f59e0b' },
          { label: 'Avg Rating', value: programs.length > 0 ? (programs.reduce((s, p) => s + p.rating.average, 0) / programs.length).toFixed(1) + ' ★' : '—', icon: <StarIcon sx={{ fontSize: 22 }} />, color: '#ec4899' },
        ].map((stat) => (
          <Grid item xs={6} md={3} key={stat.label}>
            <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'rgba(0,0,0,0.07)', bgcolor: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'box-shadow .2s', '&:hover': { boxShadow: '0 6px 24px rgba(0,0,0,0.10)' } }}>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  <Typography variant="caption" sx={{ fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: .5 }}>{stat.label}</Typography>
                  <Box sx={{ width: 36, height: 36, borderRadius: 2, bgcolor: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>{stat.icon}</Box>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Tabs Panel */}
      <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid', borderColor: 'rgba(0,0,0,0.08)', overflow: 'hidden', mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(e, v) => setTabValue(v)}
          sx={{ px: 2, borderBottom: '1px solid', borderColor: 'rgba(0,0,0,0.07)', '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, color: '#64748b', minHeight: 52, '&.Mui-selected': { color: '#0f172a' } }, '& .MuiTabs-indicator': { bgcolor: '#0f172a', height: 2.5, borderRadius: 2 } }}
        >
          <Tab label="Programs" />
          <Tab label="Active Students" />
          <Tab label="Completed" />
          <Tab label={
            <Badge badgeContent={unreadCount > 0 ? unreadCount : null} color="error" max={99}>
              <Stack direction="row" alignItems="center" spacing={0.5} sx={{ px: 0.5 }}><BellIcon sx={{ fontSize: 17 }} /><span>Notifications</span></Stack>
            </Badge>
          } />
        </Tabs>

        {tabValue === 0 && (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ '& th': { bgcolor: '#f8fafc', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: .5, color: '#64748b', borderBottom: '1px solid rgba(0,0,0,0.07)' } }}>
                  <TableCell>Title</TableCell>
                  <TableCell>Sport</TableCell>
                  <TableCell>Level</TableCell>
                  <TableCell>Enrolled</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Rating</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {programs.map((program) => (
                  <TableRow key={program._id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 600 }}>{program.title}</TableCell>
                    <TableCell>{program.sport}</TableCell>
                    <TableCell><Chip label={program.level} size="small" variant="outlined" /></TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{program.enrolled}/{program.maxStudents}</Typography>
                        <LinearProgress variant="determinate" value={(program.enrolled / program.maxStudents) * 100} sx={{ mt: 0.5, height: 4, borderRadius: 2, bgcolor: '#e2e8f0', '& .MuiLinearProgress-bar': { bgcolor: '#6366f1' } }} />
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>₹{program.price}</TableCell>
                    <TableCell>{program.rating.average.toFixed(1)} ⭐</TableCell>
                    <TableCell>
                      <Tooltip title="Edit program">
                        <Button size="small" startIcon={<EditIcon />} onClick={() => { setCurrentProgram(program); setFormData(program); setOpenDialog(true); }} sx={{ textTransform: 'none', fontWeight: 600, color: '#0f172a', borderRadius: 1.5 }}>Edit</Button>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {programs.length === 0 && (<TableRow><TableCell colSpan={7} align="center" sx={{ py: 6, color: '#94a3b8' }}>No programs yet — create your first one</TableCell></TableRow>)}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {(tabValue === 1 || tabValue === 2) && (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ '& th': { bgcolor: '#f8fafc', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: .5, color: '#64748b', borderBottom: '1px solid rgba(0,0,0,0.07)' } }}>
                  <TableCell>Student</TableCell>
                  <TableCell>Program</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Attendance</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {enrollments.filter(e => tabValue === 1 ? ['active','paused'].includes(e.status) : e.status === 'completed').map((enrollment) => (
                  <TableRow key={enrollment._id} hover sx={{ '&:last-child td': { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 600 }}>{enrollment.user?.name}</TableCell>
                    <TableCell>{enrollment.program?.title}</TableCell>
                    <TableCell>{new Date(enrollment.startDate).toLocaleDateString()}</TableCell>
                    <TableCell>{enrollment.attendedSessions}/{enrollment.totalSessions}</TableCell>
                    <TableCell>
                      <Chip label={enrollment.status} color={enrollment.status === 'active' ? 'success' : enrollment.status === 'completed' ? 'primary' : 'warning'} size="small" />
                    </TableCell>
                    <TableCell>
                      <Button size="small" startIcon={<AssessmentIcon />} sx={{ textTransform: 'none', fontWeight: 600, color: '#0f172a', borderRadius: 1.5 }}>Track</Button>
                    </TableCell>
                  </TableRow>
                ))}
                {enrollments.filter(e => tabValue === 1 ? ['active','paused'].includes(e.status) : e.status === 'completed').length === 0 && (
                  <TableRow><TableCell colSpan={6} align="center" sx={{ py: 6, color: '#94a3b8' }}>No enrollments found</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {tabValue === 3 && <NotificationsPanel />}
      </Paper>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>{currentProgram ? 'Edit Program' : 'New Program'}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Program Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Sport"
                value={formData.sport}
                onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Level"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                SelectProps={{ native: true }}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="professional">Professional</option>
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Duration (weeks)"
                value={formData.duration?.weeks || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    duration: { ...formData.duration, weeks: e.target.value },
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Sessions/Week"
                value={formData.duration?.sessionsPerWeek || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    duration: { ...formData.duration, sessionsPerWeek: e.target.value },
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Hours/Session"
                value={formData.duration?.hoursPerSession || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    duration: { ...formData.duration, hoursPerSession: e.target.value },
                  })
                }
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Price ($)"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Max Students"
                value={formData.maxStudents}
                onChange={(e) => setFormData({ ...formData, maxStudents: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Venue"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpenDialog(false)} sx={{ textTransform: 'none', color: '#64748b' }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveProgram} sx={{ bgcolor: '#0f172a', textTransform: 'none', fontWeight: 700, px: 3, borderRadius: 2, '&:hover': { bgcolor: '#1e293b' } }}>
            {currentProgram ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
      {tabValue === 3 && <NotificationsPanel sx={{ mt: 2 }} />}
    </Container>
  );
}

export default CoachDashboard;
