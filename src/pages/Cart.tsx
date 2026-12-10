import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { useCart } from "../contexts/CartContext"
import { Link, useLocation, useNavigate } from 'react-router'
import { isLoggedIn } from '../api/auth'
import { useEffect } from 'react'

export default function Cart() {
    const { cart, handleCart } = useCart()
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        isLoggedIn()
            .then(res => {
                !res && navigate('/login', { state: { from: '/cart' } })
                return null
            })
    }, [])

    const products = cart?.products || []
    const subtotal = products.reduce((sum, item) => sum + item.total, 0)
    const discount = products.reduce((sum, item) => sum + (item.total - item.discountedTotal), 0)
    const total = subtotal - discount

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -0.5 }}>Shopping Cart</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {cart?.totalQuantity || 0} {cart?.totalQuantity === 1 ? 'item' : 'items'} in your cart
                    </Typography>
                </Box>
                <Button component={Link} to="/" variant="text" size="small">Continue Shopping</Button>
            </Box>

            <Grid container spacing={3} sx={{ alignItems: "flex-start" }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Stack spacing={2}>
                        {products.length === 0 ? (
                            <Paper sx={{ p: { xs: 4, md: 6 }, textAlign: 'center', borderRadius: 3 }}>
                                <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: 'text.disabled', mb: 1 }} />
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Your cart is empty</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
                                    Looks like you haven&apos;t added anything yet. Let&apos;s fix that.
                                </Typography>
                                <Button component={Link} to="/" variant="contained" size="large" sx={{ borderRadius: 2, px: 4, textTransform: 'none' }}>
                                    Start Shopping
                                </Button>
                            </Paper>
                        ) : (
                            products.map(item => (
                                <Card key={item.id} sx={{ display: 'flex', p: 2, gap: 2, borderRadius: 3, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', alignItems: 'center' }}>
                                    <CardMedia
                                        component="img"
                                        src={item.thumbnail}
                                        alt={item.title}
                                        sx={{ width: { xs: 84, sm: 110 }, height: { xs: 84, sm: 110 }, objectFit: 'cover', borderRadius: 2, flexShrink: 0 }}
                                    />
                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.3 }}>{item.title}</Typography>
                                            {item.discountPercentage > 0 && (
                                                <Chip label={`-${Math.round(item.discountPercentage)}%`} color="success" size="small" sx={{ height: 20, fontWeight: 700 }} />
                                            )}
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize', mt: 0.3 }}>{item.category}</Typography>
                                        <Typography variant="body2" color="text.secondary">${item.price.toFixed(2)} each</Typography>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5 }}>
                                            <Paper variant="outlined" sx={{ display: 'flex', alignItems: 'center', borderRadius: 2, overflow: 'hidden' }}>
                                                <IconButton size="small" onClick={e => handleCart(e, item.id, 1, true)} disabled={item.quantity <= 1} aria-label="Decrease quantity">
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>{item.quantity}</Typography>
                                                <IconButton size="small" onClick={e => handleCart(e, item.id, 1)} aria-label="Increase quantity">
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Paper>
                                            <Typography variant="caption" color="text.secondary">In stock</Typography>
                                        </Box>
                                    </Box>

                                    <Box sx={{ textAlign: 'right', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>${item.discountedTotal.toFixed(2)}</Typography>
                                        {item.discountPercentage > 0 && (
                                            <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                                                ${item.total}
                                            </Typography>
                                        )}
                                        <IconButton color="error" size="small" onClick={e => handleCart(e, item.id, item.quantity, true)} aria-label="Remove item" sx={{ mt: 0.5 }}>
                                            <DeleteOutlinedIcon />
                                        </IconButton>
                                    </Box>
                                </Card>
                            ))
                        )}
                    </Stack>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, position: 'sticky', top: 80, borderRadius: 3, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                        <Typography variant="h6" sx={{ fontWeight: 800 }} gutterBottom>Order Summary</Typography>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.8 }}>
                            <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.8 }}>
                            <Typography variant="body2" color="text.secondary">Discount</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }} color="success.main">-{discount ? `${discount.toFixed(2)}` : '$0.00'}</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.8 }}>
                            <Typography variant="body2" color="text.secondary">Shipping</Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>${total.toFixed(2)}</Typography>
                        </Box>

                        <Button fullWidth variant="contained" size="large" disabled={products.length === 0} sx={{ mb: 1, borderRadius: 2, py: 1.4, textTransform: 'none', fontWeight: 700 }}
                        onClick={e => navigate('/checkout/address')}
                        >
                            Checkout • ${total.toFixed(2)}
                        </Button>
                        <Button component={Link} to="/" fullWidth variant="outlined" size="large" sx={{ borderRadius: 2, py: 1.2, textTransform: 'none', fontWeight: 600 }}>
                            Continue Shopping
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    )
}