import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Divider,
  CircularProgress,
  Alert,
  Snackbar,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Rating,
} from '@mui/material';
import {
  Restaurant as RestaurantIcon,
  CheckCircle as CheckCircleIcon,
  LocalFireDepartment as FireIcon,
  DoneAll as DoneAllIcon,
  Cancel as CancelIcon,
  Pending as PendingIcon,
  DeliveryDining as DeliveryIcon,
  HourglassTop as WaitingIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { foodAPI } from '../../utils/api';
import { connectSocket } from '../../utils/socket';

// ── Status meta ───────────────────────────────────────────────────────────────
const STATUS = {
  placed:    { label: 'Waiting for Kitchen',  color: 'warning',  icon: <WaitingIcon />,      progress: 10, active: true  },
  confirmed: { label: 'Order Confirmed ✓',    color: 'info',     icon: <CheckCircleIcon />,  progress: 30, active: true  },
  preparing: { label: 'Being Prepared 🔥',    color: 'primary',  icon: <FireIcon />,         progress: 55, active: true  },
  ready:     { label: 'Ready for Pickup 🍽️',  color: 'success',  icon: <DoneAllIcon />,      progress: 80, active: true  },
  delivered: { label: 'Delivered ✅',          color: 'default',  icon: <DeliveryIcon />,     progress: 100, active: false },
  cancelled: { label: 'Cancelled',             color: 'error',    icon: <CancelIcon />,       progress: 0, active: false  },
};

const ACTIVE_STATUSES = ['placed', 'confirmed', 'preparing', 'ready'];

// ── Single order card ─────────────────────────────────────────────────────────
function OrderStatusCard({ order }) {
  const cfg = STATUS[order.status] || STATUS.placed;

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid',
        borderColor: cfg.active ? `${cfg.color}.main` : 'rgba(255, 255, 255, 0.1)',
        mb: 2.5,
        overflow: 'visible',
        position: 'relative',
        transition: 'all 0.3s ease',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.2)' }
      }}
    >
      {/* Active pulse ring */}
      {cfg.active && (
        <Box
          sx={{
            position: 'absolute',
            top: -4, right: -4,
            width: 16, height: 16,
            borderRadius: '50%',
            bgcolor: `${cfg.color}.main`,
            animation: 'pulse 1.5s ease-in-out infinite',
            '@keyframes pulse': {
              '0%,100%': { transform: 'scale(1)', opacity: 1 },
              '50%': { transform: 'scale(1.6)', opacity: 0.4 },
            },
          }}
        />
      )}

      <CardContent sx={{ pb: '12px !important' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#F8FAFC' }}>
            Order #{String(order._id).slice(-6).toUpperCase()}
          </Typography>
          <Chip
            label={cfg.label}
            color={cfg.color}
            size="small"
            icon={cfg.icon}
          />
        </Box>

        {/* Progress bar */}
        <LinearProgress
          variant="determinate"
          value={cfg.progress}
          color={cfg.color === 'default' ? 'inherit' : cfg.color}
          sx={{ borderRadius: 4, height: 6, mb: 1.5 }}
        />

        {/* Items */}
        <Typography variant="caption" color="#94A3B8" sx={{ display: 'block', mb: 1, fontWeight: 500 }}>
          {order.items?.map((i) => `${i.name} ×${i.quantity}`).join(' · ')}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, alignItems: 'center' }}>
          <Typography variant="body2" sx={{ fontWeight: 900, color: '#F8FAFC' }}>
            ₹{order.totalAmount?.toFixed(2)}
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 700, color: cfg.active ? (cfg.color === 'warning' ? '#f59e0b' : '#60A5FA') : '#475569' }}>
            {cfg.active ? '● Processing' : '● Completed'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function MyFoodOrders({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { message, severity }
  const [ratingDialog, setRatingDialog] = useState({ open: false, orderId: null, food: 0, service: 0, comment: '' });
  const [ratingSubmitting, setRatingSubmitting] = useState(false);

  const loadOrders = useCallback(async () => {
    try {
      const res = await foodAPI.getUserOrders();
      setOrders(res.data.orders || []);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmitRating = async () => {
    if (!ratingDialog.food) return;
    setRatingSubmitting(true);
    try {
      await foodAPI.rateOrder(ratingDialog.orderId, {
        food: ratingDialog.food,
        service: ratingDialog.service || null,
        comment: ratingDialog.comment.trim(),
      });
      setToast({ message: '⭐ Thank you for rating your order!', severity: 'success' });
      setRatingDialog({ open: false, orderId: null, food: 0, service: 0, comment: '' });
      loadOrders(); // refresh to reflect rated
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to submit rating', severity: 'error' });
    } finally {
      setRatingSubmitting(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // ── Socket: listen for status updates ──────────────────────────────────────
  useEffect(() => {
    const userId = user?.id || user?._id;
    if (!userId) return;

    const socket = connectSocket(user.role, userId);

    socket.on('order_status_updated', (updatedOrder) => {
      // Update the matching order in state immediately
      setOrders((prev) =>
        prev.map((o) => (o._id === updatedOrder._id ? updatedOrder : o))
      );

      const orderRef = `#${String(updatedOrder._id).slice(-6).toUpperCase()}`;

      if (updatedOrder.status === 'confirmed') {
        setToast({
          message: `🎉 Order ${orderRef} confirmed! Kitchen is getting ready.`,
          severity: 'success',
        });
      } else if (updatedOrder.status === 'preparing') {
        setToast({ message: `🔥 Kitchen is now preparing your order ${orderRef}!`, severity: 'info' });
      } else if (updatedOrder.status === 'ready') {
        setToast({ message: `🍽️ Order ${orderRef} is ready! Heading your way.`, severity: 'success' });
      } else if (updatedOrder.status === 'delivered') {
        setToast({ message: `✅ Order ${orderRef} delivered. Enjoy your meal!`, severity: 'success' });
      } else if (updatedOrder.status === 'cancelled') {
        setToast({ message: `❌ Order ${orderRef} was cancelled by the kitchen.`, severity: 'error' });
      }
    });

    return () => {
      socket.off('order_status_updated');
    };
  }, [user]);

  const activeOrders = orders.filter((o) => ACTIVE_STATUSES.includes(o.status));
  const pastOrders   = orders.filter((o) => !ACTIVE_STATUSES.includes(o.status));

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Toast notification */}
      <Snackbar
        open={!!toast}
        autoHideDuration={6000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          severity={toast?.severity || 'info'}
          onClose={() => setToast(null)}
          sx={{ fontWeight: 600, borderRadius: 2, boxShadow: 4 }}
        >
          {toast?.message}
        </Alert>
      </Snackbar>

      {/* Active orders */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
          <RestaurantIcon sx={{ color: '#f59e0b', fontSize: 28 }} />
          <Typography variant="h5" className="text-gradient" sx={{ fontWeight: 900 }}>
            Active Orders
          </Typography>
          {activeOrders.length > 0 && (
            <Chip 
              label={activeOrders.length} 
              size="small" 
              sx={{ bgcolor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', fontWeight: 900, border: '1px solid rgba(245, 158, 11, 0.2)' }} 
            />
          )}
        </Stack>

        {activeOrders.length === 0 ? (
          <Alert severity="info" icon={<PendingIcon />}>
            No active orders right now. Visit the Food page to place one!
          </Alert>
        ) : (
          activeOrders.map((o) => <OrderStatusCard key={o._id} order={o} />)
        )}
      </Box>

      {/* Past orders */}
      {pastOrders.length > 0 && (
        <Box>
          <Divider sx={{ mb: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
          <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 800, color: '#F8FAFC', letterSpacing: 1 }}>
            ORDER HISTORY
          </Typography>
          <List dense disablePadding>
            {pastOrders.slice(0, 5).map((o) => {
              const cfg = STATUS[o.status] || STATUS.delivered;
              const canRate = o.status === 'delivered' && !o.rating?.food;
              return (
                <ListItem
                  key={o._id}
                  disableGutters
                  sx={{ borderBottom: '1px solid', borderColor: 'rgba(255, 255, 255, 0.04)', py: 1.5 }}
                  secondaryAction={
                    canRate ? (
                      <Button
                        size="small"
                        startIcon={<StarIcon />}
                        onClick={() => setRatingDialog({ open: true, orderId: o._id, food: 0, service: 0, comment: '' })}
                        sx={{ textTransform: 'none', fontWeight: 600, color: '#f59e0b', fontSize: '0.75rem' }}
                      >
                        Rate
                      </Button>
                    ) : o.rating?.food ? (
                      <Rating value={o.rating.food} size="small" readOnly />
                    ) : null
                  }
                >
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Typography sx={{ fontWeight: 800, color: '#F8FAFC' }}>
                          #{String(o._id).slice(-6).toUpperCase()}
                        </Typography>
                        <Chip 
                          label={cfg.label} 
                          size="small" 
                          variant="outlined" 
                          sx={{ fontWeight: 700, color: '#94A3B8', borderColor: 'rgba(255, 255, 255, 0.1)' }} 
                        />
                      </Box>
                    }
                    secondary={`${o.items?.map((i) => `${i.name} ×${i.quantity}`).join(', ')} · ₹${o.totalAmount?.toFixed(2)}`}
                  />
                </ListItem>
              );
            })}
          </List>
        </Box>
      )}
    </Box>
  );
}
