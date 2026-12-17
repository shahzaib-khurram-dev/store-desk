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
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import ShieldIcon from '@mui/icons-material/Shield'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useCart } from '../contexts/CartContext'
import { Link, useNavigate } from 'react-router'
import { isLoggedIn } from '../api/auth'
import { useEffect } from 'react'
import { useCurrency } from '../contexts/CurrencyContext'
import { useToastStore } from '../store/toastStore'

export default function Cart() {
    const { cart, handleCart } = useCart()
    const { formatCur } = useCurrency()
    const navigate = useNavigate()
    const showToast = useToastStore(s => s.showToast)

    useEffect(() => {
        if (!isLoggedIn()) navigate('/login', { state: { from: '/cart' } })
    }, [navigate])

    const products = cart?.products || []
    const subtotal = products.reduce((sum, item) => sum + item.total, 0)
    const discount = products.reduce((sum, item) => sum + (item.total - item.discountedTotal), 0)
    const total = subtotal - discount
    const itemCount = cart?.totalQuantity || 0

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2, md: 3 }, py: { xs: 3, md: 5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                <Box>
                    <Typography variant="h4">Shopping Cart</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
                    </Typography>
                </Box>
                <Button component={Link} to="/" variant="text" size="small">Continue Shopping</Button>
            </Box>

            <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Stack spacing={2}>
                        {products.length === 0 ? (
                            <Paper sx={{ p: { xs: 4, md: 6 }, textAlign: 'center' }}>
                                <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: 'text.disabled', mb: 1 }} />
                                <Typography variant="h6">Your cart is empty</Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
                                    Looks like you haven&apos;t added anything yet. Let&apos;s fix that.
                                </Typography>
                                <Button component={Link} to="/" variant="contained" size="large" sx={{ px: 4 }}>
                                    Start Shopping
                                </Button>
                            </Paper>
                        ) : (
                            products.map((item) => (
                                <Card key={item.id} sx={{ display: 'flex', p: { xs: 1.5, sm: 2 }, gap: 2, alignItems: 'center' }}>
                                    <CardMedia
                                        component={Link}
                                        to={`/products/${item.id}`}
                                        src={item.thumbnail}
                                        alt={item.title}
                                        sx={{ width: { xs: 84, sm: 110 }, height: { xs: 84, sm: 110 }, objectFit: 'cover', borderRadius: 2, flexShrink: 0, display: 'block' }}
                                    />
                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                                            <Typography
                                                variant="subtitle1"
                                                component={Link}
                                                to={`/products/${item.id}`}
                                                sx={{ fontWeight: 700, lineHeight: 1.3, color: 'text.primary', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                                            >
                                                {item.title}
                                            </Typography>
                                            {item.discountPercentage > 0 && (
                                                <Chip label={`-${Math.round(item.discountPercentage)}%`} color="success" size="small" sx={{ height: 22, fontWeight: 700 }} />
                                            )}
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize', mt: 0.3 }}>
                                            {item.category}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">{formatCur(item.price)} each</Typography>

                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1.5, flexWrap: 'wrap' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', border: 1.5, borderColor: 'divider', borderRadius: 999 }}>
                                                <IconButton size="small" onClick={(e) => handleCart(e, item.id, 1, true)} disabled={item.quantity <= 1} aria-label="Decrease quantity">
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }}>{item.quantity}</Typography>
                                                <IconButton size="small" onClick={(e) => handleCart(e, item.id, 1)} aria-label="Increase quantity">
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                            <Typography variant="caption" color="success.main" sx={{ fontWeight: 600 }}>In stock</Typography>
                                        </Box>
                                    </Box>

                                    <Box sx={{ textAlign: 'right', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{formatCur(item.discountedTotal)}</Typography>
                                        {item.discountPercentage > 0 && (
                                            <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                                                {formatCur(item.total)}
                                            </Typography>
                                        )}
                                        <IconButton color="error" size="small" onClick={(e) => {
                                            showToast('Removed from Cart', 'warning')
                                            handleCart(e, item.id, 0)
                                        }} aria-label="Remove item" sx={{ mt: 0.5 }}>
                                            <DeleteOutlinedIcon />
                                        </IconButton>
                                    </Box>
                                </Card>
                            ))
                        )}
                    </Stack>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, position: { md: 'sticky' }, top: { md: 84 } }}>
                        <Typography variant="h6" gutterBottom>Order Summary</Typography>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.8 }}>
                            <Typography variant="body2" color="text.secondary">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCur(subtotal)}</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.8 }}>
                            <Typography variant="body2" color="text.secondary">Discount</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }} color="success.main">
                                {discount > 0 ? `-${formatCur(discount)}` : formatCur(0)}
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{formatCur(total)}</Typography>
                        </Box>

                        <Button
                            fullWidth
                            variant="contained"
                            size="large"
                            disabled={products.length === 0}
                            endIcon={<ArrowForwardIcon />}
                            sx={{ mb: 1.5, py: 1.4 }}
                            onClick={() => navigate('/checkout/address')}
                        >
                            Checkout • {formatCur(total)}
                        </Button>
                        <Button component={Link} to="/" fullWidth variant="outlined" size="large" sx={{ py: 1.2 }}>
                            Continue Shopping
                        </Button>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2.5, justifyContent: 'center' }}>
                            <ShieldIcon color="success" fontSize="small" />
                            <Typography variant="caption" color="text.secondary">Secure checkout • 30-day returns</Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    )
}