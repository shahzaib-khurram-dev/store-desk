import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import CardMedia from '@mui/material/CardMedia'
import Skeleton from '@mui/material/Skeleton'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { useLocation, useNavigate, useParams } from 'react-router'
import { useCartById } from '../hooks/useCarts'
import { useCurrency } from '../contexts/CurrencyContext'

export default function CartDetails() {
    const { id } = useParams()
    const location = useLocation()
    const navigate = useNavigate()
    const { formatCur } = useCurrency()

    const stateCart = location.state
    const { data: fetchedRes, isLoading, isError } = useCartById(stateCart ? null : id)
    const fetchedCart = fetchedRes?.data || fetchedRes
    const cart = stateCart || fetchedCart

    if (!stateCart && isLoading) {
        return (
            <Paper sx={{ maxWidth: 900, mx: 'auto', mt: { xs: 2, md: 4 }, p: { xs: 2.5, sm: 3.5 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                    <Skeleton variant="circular" width={30} height={30} />
                    <Skeleton variant="text" width={180} height={32} />
                </Box>
                {[0, 1, 2].map((i) => (
                    <Box key={i} sx={{ display: 'flex', gap: 2, py: 1.5 }}>
                        <Skeleton variant="rounded" width={64} height={64} />
                        <Box sx={{ flex: 1 }}>
                            <Skeleton variant="text" width="60%" height={24} />
                            <Skeleton variant="text" width="40%" height={20} />
                        </Box>
                        <Skeleton variant="text" width={80} height={24} />
                    </Box>
                ))}
            </Paper>
        )
    }

    if (!stateCart && (isError || !cart)) {
        return (
            <Paper sx={{ maxWidth: 900, mx: 'auto', mt: { xs: 2, md: 4 }, p: { xs: 2.5, sm: 3.5 }, textAlign: 'center' }}>
                <Typography variant="h6">Cart not found</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                    This cart could not be loaded. It may have been deleted.
                </Typography>
                <Button variant="contained" onClick={() => navigate('/admin')}>
                    Back to Dashboard
                </Button>
            </Paper>
        )
    }

    const subtotal = cart.products?.reduce((sum, item) => sum + item.total, 0) || 0
    const discount = cart.products?.reduce((sum, item) => sum + (item.total - item.discountedTotal), 0) || 0

    return (
        <Paper sx={{ maxWidth: 900, mx: 'auto', mt: { xs: 2, md: 4 }, p: { xs: 2.5, sm: 3.5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 30, height: 30, fontSize: 14, fontWeight: 700 }}>
                    <ShoppingCartIcon fontSize="small" />
                </Avatar>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h6">Cart #{cart.id}</Typography>
                    <Typography variant="body2" color="text.secondary">User {cart.userId} • {cart.totalQuantity} items • {cart.totalProducts} products</Typography>
                </Box>
                <Button variant="outlined" size="small" startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin')}>
                    Back
                </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            {cart.products?.map((item) => (
                <Box key={item.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', py: 1.5 }}>
                    <CardMedia component="img" image={item.thumbnail} alt={item.title} sx={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 2, flexShrink: 0 }} />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 650 }} noWrap>{item.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                            {formatCur(item.price)} each • Qty {item.quantity}
                        </Typography>
                        {item.discountPercentage > 0 && (
                            <Chip label={`-${Math.round(item.discountPercentage)}%`} color="success" size="small" sx={{ height: 20, fontWeight: 700, mt: 0.5 }} />
                        )}
                    </Box>
                    <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 750 }}>{formatCur(item.discountedTotal)}</Typography>
                        {item.discountPercentage > 0 && (
                            <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through', display: 'block' }}>
                                {formatCur(item.total)}
                            </Typography>
                        )}
                    </Box>
                </Box>
            ))}

            <Divider sx={{ my: 3 }} />

            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }} gutterBottom>Cart Info</Typography>
                    <Typography variant="body2" color="text.secondary">Cart ID: {cart.id}</Typography>
                    <Typography variant="body2" color="text.secondary">User ID: {cart.userId}</Typography>
                    <Typography variant="body2" color="text.secondary">Total Products: {cart.totalProducts}</Typography>
                    <Typography variant="body2" color="text.secondary">Total Quantity: {cart.totalQuantity}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                        <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCur(subtotal)}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                        <Typography variant="body2" color="text.secondary">Discount</Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }} color="success.main">
                            {discount > 0 ? `-${formatCur(discount)}` : formatCur(0)}
                        </Typography>
                    </Box>
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
                        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{formatCur(cart.discountedTotal ?? cart.total)}</Typography>
                    </Box>
                </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 3.5, flexWrap: 'wrap' }}>
                <Button variant="outlined" size="large" startIcon={<ArrowBackIcon />} onClick={() => navigate('/admin')}>
                    Back to Dashboard
                </Button>
                <Button variant="contained" size="large" onClick={() => navigate('/admin/products')}>
                    Manage Products
                </Button>
            </Box>
        </Paper>
    )
}