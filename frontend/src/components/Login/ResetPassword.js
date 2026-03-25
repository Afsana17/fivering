import React, { useState } from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import { authAPI } from '../../utils/api';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Link,
  InputAdornment,
  IconButton,
  CircularProgress,
  Fade,
  Zoom,
  LinearProgress,
} from '@mui/material';
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  LockReset,
  CheckCircle,
  ArrowBack,
} from '@mui/icons-material';

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: location.state?.email || '',
    otp: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [mounted] = useState(true);

  const { email, otp, newPassword, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      setError('Reset code must be 6 digits');
      return;
    }

    setLoading(true);
    try {
      await authAPI.resetPassword({ email, otp, newPassword });
      setSuccess(true);
      setTimeout(() => navigate('/login', { state: { resetSuccess: true } }), 2500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputSx = {
    mb: 2,
    '& .MuiOutlinedInput-root': {
      transition: 'all 0.3s ease',
      '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(30,64,175,0.15)' },
      '&.Mui-focused': { transform: 'translateY(-2px)', boxShadow: '0 4px 12px rgba(30,64,175,0.25)' },
    },
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #BFDBFE 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
          borderRadius: '50%',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(30,64,175,0.1) 0%, transparent 70%)',
          borderRadius: '50%',
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 10 }}>
        <Fade in={mounted} timeout={800}>
          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              border: '1px solid #E2E8F0',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
              background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #1E40AF, #3B82F6, #1E40AF)',
                borderRadius: '16px 16px 0 0',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 4, sm: 6 } }}>
              {success ? (
                <Fade in timeout={600}>
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <CheckCircle
                      sx={{
                        fontSize: 90,
                        color: 'success.main',
                        mb: 2,
                        animation: 'scaleIn 0.5s ease-out',
                        '@keyframes scaleIn': {
                          '0%': { transform: 'scale(0)' },
                          '50%': { transform: 'scale(1.2)' },
                          '100%': { transform: 'scale(1)' },
                        },
                      }}
                    />
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                      Password Reset!
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                      Your password has been updated. Redirecting to sign in…
                    </Typography>
                    <LinearProgress
                      sx={{
                        borderRadius: 2,
                        height: 6,
                        backgroundColor: 'rgba(76,175,80,0.2)',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(90deg, #4CAF50, #81C784)',
                        },
                      }}
                    />
                  </Box>
                </Fade>
              ) : (
                <>
                  <Zoom in={mounted} style={{ transitionDelay: '300ms' }}>
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                      <Box
                        sx={{
                          width: 80,
                          height: 80,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 3,
                        }}
                      >
                        <LockReset sx={{ fontSize: 40, color: '#fff' }} />
                      </Box>
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 900,
                          background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          mb: 1,
                        }}
                      >
                        Reset Password
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        Enter the code from your email and your new password.
                      </Typography>
                    </Box>
                  </Zoom>

                  {error && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                      {error}
                    </Alert>
                  )}

                  <Box component="form" onSubmit={handleSubmit} noValidate>
                    {/* Email */}
                    <TextField
                      fullWidth
                      label="Email Address"
                      name="email"
                      type="email"
                      value={email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Email sx={{ color: 'primary.main' }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={inputSx}
                    />

                    {/* OTP */}
                    <TextField
                      fullWidth
                      label="6-Digit Reset Code"
                      name="otp"
                      value={otp}
                      onChange={(e) => {
                        // Allow digits only, max 6
                        const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                        setFormData({ ...formData, otp: val });
                      }}
                      required
                      inputProps={{ maxLength: 6, inputMode: 'numeric', pattern: '[0-9]*' }}
                      autoFocus={!!email}
                      sx={{
                        ...inputSx,
                        '& input': { letterSpacing: '0.4em', fontWeight: 700, fontSize: '1.2rem', textAlign: 'center' },
                      }}
                    />

                    {/* New Password */}
                    <TextField
                      fullWidth
                      label="New Password"
                      name="newPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: 'primary.main' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                              {showPassword ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={inputSx}
                    />

                    {/* Confirm Password */}
                    <TextField
                      fullWidth
                      label="Confirm New Password"
                      name="confirmPassword"
                      type={showConfirm ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={handleChange}
                      required
                      autoComplete="new-password"
                      error={!!confirmPassword && confirmPassword !== newPassword}
                      helperText={confirmPassword && confirmPassword !== newPassword ? 'Passwords do not match' : ''}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Lock sx={{ color: 'primary.main' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowConfirm(!showConfirm)} edge="end">
                              {showConfirm ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{ mb: 3 }}
                    />

                    <Button
                      type="submit"
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={loading}
                      sx={{
                        mb: 2,
                        py: 1.8,
                        fontSize: '1.1rem',
                        textTransform: 'none',
                        fontWeight: 700,
                        borderRadius: 2,
                        background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(30,64,175,0.3)',
                        },
                        '&.Mui-disabled': { background: 'rgba(30,64,175,0.6)' },
                        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                      }}
                    >
                      {loading ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CircularProgress size={20} sx={{ color: '#fff' }} />
                          <Typography variant="button">Resetting...</Typography>
                        </Box>
                      ) : (
                        'Reset Password'
                      )}
                    </Button>

                    <Box sx={{ textAlign: 'center' }}>
                      <Link
                        component={RouterLink}
                        to="/forgot-password"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          color: 'text.secondary',
                          fontWeight: 600,
                          textDecoration: 'none',
                          fontSize: '0.9rem',
                          '&:hover': { color: 'primary.main' },
                          transition: 'color 0.2s',
                        }}
                      >
                        <ArrowBack fontSize="small" />
                        Request a new code
                      </Link>
                    </Box>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
};

export default ResetPassword;
