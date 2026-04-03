import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Avatar,
  IconButton,
  Button,
  TextField,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from '@mui/material';
import Layout from '../components/Layout.js';
import { useCart } from '../../../context/CartContext';
import { foodAPI, SERVER_BASE } from '../../../utils/api';
import { useNotifications } from '../../../context/NotificationContext';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();

  // Checkout dialog state
  const [dialogOpen, setDialogOpen]             = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Request state
  const [loading, setLoading]               = useState(false);
  const [error, setError]                   = useState('');
  const [success, setSuccess]               = useState(false);

  // ── Open dialog (after auth check) ───────────────────────────────────────
  const handleCheckoutClick = () => {
    if (!localStorage.getItem('user')) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    setError('');
    setDialogOpen(true);
  };

  // ── Submit order to backend ───────────────────────────────────────────────
  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');

    try {
      const payload = {
        vendorId: cartItems[0]?.vendorId || cartItems[0]?.vendor,
        items: cartItems.map((item) => ({
          menuItemId: item._id,
          quantity: item.quantity,
        })),
        specialInstructions: specialInstructions.trim(),
      };

      const res = await foodAPI.createOrder(payload);

      if (res.data.success) {
        const order = res.data.order;
        const orderRef   = `#${String(order._id).slice(-6).toUpperCase()}`;
        const itemSummary = order.items?.map((i) => `${i.name} ×${i.quantity}`).join(', ') || '';

        // ── Fire bell notification immediately ─────────────────────────────
        addNotification({
          type:     'order_placed',
          title:    `Order Placed ${orderRef} 🛒`,
          message:  `${itemSummary} · ₹${order.totalAmount?.toFixed(2)} — Waiting for kitchen`,
          severity: 'info',
          emoji:    '🛒',
          data:     order,
        });

        setSuccess(true);
        setDialogOpen(false);
        clearCart();
        setTimeout(() => navigate('/dashboard'), 2500);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to place order. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <Layout>
      {/* Hero */}
      <Box
        sx={{
          color: '#F8FAFC',
          py: { xs: 5, md: 8 },
          textAlign: 'center',
          background:
            'radial-gradient(1000px 420px at 15% -10%, rgba(59,130,246,0.24), transparent 60%), radial-gradient(900px 420px at 85% 0%, rgba(16,185,129,0.18), transparent 55%), #0B1120',
        }}
      >
        <Container maxWidth="md">
          <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 800, letterSpacing: 6, textTransform: 'uppercase', color: '#FBBF24', mb: 2.5, mt: 0.5, opacity: 0.95 }}>
            5Rings Kitchen
          </Typography>
          <Typography sx={{ fontWeight: 900, fontSize: { xs: '2.5rem', md: '4rem' }, letterSpacing: -2, lineHeight: 1 }}>
            Shopping Cart
          </Typography>
        </Container>
      </Box>

      <Box sx={{ bgcolor: '#0B1120', minHeight: '60vh', py: 5 }}>
        <Container maxWidth="lg">
          {success && (
            <Alert severity="success" sx={{ mb: 4, borderRadius: 2 }}>
              Order placed successfully! The kitchen has been notified. Redirecting to your dashboard…
            </Alert>
          )}

          {cartItems.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 12 }}>
              <ShoppingCartIcon sx={{ fontSize: 72, color: '#cbd5e1', mb: 3 }} />
              <Typography sx={{ fontWeight: 700, fontSize: '1.4rem', color: '#E2E8F0', mb: 1 }}>
                Your cart is empty
              </Typography>
              <Typography sx={{ color: '#94A3B8', mb: 4 }}>
                Add some delicious items from our menu.
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/food')}
                sx={{ bgcolor: '#2563EB', borderRadius: 2, px: 4, py: 1.5, fontWeight: 700, '&:hover': { bgcolor: '#1D4ED8' } }}
              >
                Browse Menu
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, alignItems: 'flex-start' }}>

              {/* ── Cart Items ── */}
              <Box sx={{ flex: 2 }}>
                <Box sx={{ bgcolor: 'rgba(15,23,42,0.85)', borderRadius: 3, border: '1px solid rgba(148,163,184,0.18)', overflow: 'hidden', boxShadow: '0 20px 60px rgba(2,6,23,0.45)' }}>
                  {cartItems.map((item, index) => (
                    <React.Fragment key={item._id || item.id}>
                      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'stretch', sm: 'center' }, p: { xs: 2.5, sm: 3 }, gap: { xs: 2, sm: 2.5 } }}>
                        
                        {/* Upper Row: Image + Details */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1, minWidth: 0 }}>
                          {/* Image */}
                          {item.image ? (
                            <Box
                              component="img"
                              src={`${SERVER_BASE}${item.image}`}
                              alt={item.name}
                              sx={{ width: 80, height: 80, borderRadius: 2, objectFit: 'cover', flexShrink: 0 }}
                            />
                          ) : (
                            <Box sx={{ width: 80, height: 80, borderRadius: 2, bgcolor: 'rgba(148,163,184,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <RestaurantMenuIcon sx={{ fontSize: 32, color: '#94A3B8' }} />
                            </Box>
                          )}

                          {/* Name + Price */}
                          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: '#F8FAFC', mb: 0.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {item.name}
                            </Typography>
                            <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#F8FAFC' }}>
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </Typography>
                            <Typography sx={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                              ₹{item.price.toFixed(2)} each
                            </Typography>
                          </Box>
                        </Box>

                        {/* Lower Row / Right Side: Qty controls + Delete */}
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'space-between', sm: 'flex-end' }, gap: 2, width: { xs: '100%', sm: 'auto' } }}>
                          {/* Qty controls */}
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, border: '1px solid rgba(148,163,184,0.25)', borderRadius: 2, px: 0.5 }}>
                            <IconButton
                              size="small"
                              onClick={() => updateQuantity(item._id || item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              sx={{ color: '#CBD5E1' }}
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography sx={{ fontWeight: 700, fontSize: '1rem', minWidth: 24, textAlign: 'center', color: '#F8FAFC' }}>
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => updateQuantity(item._id || item.id, item.quantity + 1)}
                              sx={{ color: '#CBD5E1' }}
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Box>

                          {/* Delete */}
                          <IconButton
                            onClick={() => removeFromCart(item._id || item.id)}
                            sx={{ color: '#F87171', bgcolor: { xs: 'rgba(248,113,113,0.12)', sm: 'transparent' }, p: { xs: 1.5, sm: 1 }, borderRadius: 2, '&:hover': { bgcolor: 'rgba(248,113,113,0.2)' } }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>

                      </Box>
                      {index < cartItems.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </Box>
              </Box>

              {/* ── Order Summary ── */}
              <Box sx={{ flex: 1, position: { md: 'sticky' }, top: 24 }}>
                <Box sx={{ bgcolor: 'rgba(15,23,42,0.9)', borderRadius: 3, border: '1px solid rgba(148,163,184,0.18)', p: 3.5, boxShadow: '0 20px 60px rgba(2,6,23,0.45)' }}>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', color: '#F8FAFC', mb: 2.5 }}>
                    Order Summary
                  </Typography>
                  <Divider sx={{ mb: 2.5, borderColor: 'rgba(148,163,184,0.2)' }} />

                  <Box sx={{ mb: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {cartItems.map((item) => (
                      <Box key={item._id || item.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography sx={{ fontSize: '0.9rem', color: '#CBD5E1' }}>
                          {item.name} <span style={{ color: '#94a3b8' }}>× {item.quantity}</span>
                        </Typography>
                        <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: '#E2E8F0' }}>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Divider sx={{ mb: 2.5, borderColor: 'rgba(148,163,184,0.2)' }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography sx={{ fontWeight: 800, fontSize: { xs: '0.9rem', sm: '1.1rem' }, color: '#E2E8F0' }}>Total</Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: { xs: '1.2rem', sm: '1.4rem' }, color: '#F8FAFC' }}>
                      ₹{getCartTotal().toFixed(2)}
                    </Typography>
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingCartCheckoutIcon />}
                    onClick={handleCheckoutClick}
                    disabled={success}
                    sx={{ bgcolor: '#2563EB', borderRadius: 2, py: 1.5, fontWeight: 700, fontSize: '1rem', mb: 1.5, '&:hover': { bgcolor: '#1D4ED8' } }}
                  >
                    Checkout
                  </Button>

                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => navigate('/food')}
                    sx={{ borderColor: 'rgba(148,163,184,0.4)', color: '#CBD5E1', borderRadius: 2, py: 1.5, fontWeight: 600, '&:hover': { borderColor: '#93C5FD', color: '#E2E8F0', bgcolor: 'transparent' } }}
                  >
                    Continue Shopping
                  </Button>
                </Box>
              </Box>

            </Box>
          )}
        </Container>
      </Box>

      {/* ── Checkout Dialog ──────────────────────────────────────────────── */}
      <Dialog open={dialogOpen} onClose={() => !loading && setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Your Order</DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            label="Special Instructions (optional)"
            fullWidth
            multiline
            rows={3}
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Allergies, no spice, extra sauce…"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} disabled={loading}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handlePlaceOrder}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
          >
            {loading ? 'Placing…' : `Place Order — ₹${getCartTotal().toFixed(2)}`}
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default Cart;
