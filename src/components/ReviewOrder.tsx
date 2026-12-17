import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import CardMedia from '@mui/material/CardMedia'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import EditIcon from '@mui/icons-material/Edit'
import { useNavigate } from 'react-router'
import { useFormContext } from 'react-hook-form'
import { useCart } from '../contexts/CartContext'
import { useCurrency } from '../contexts/CurrencyContext'

export default function ReviewOrder() {
    const navigate = useNavigate()
    const { getValues, reset } = useFormContext()
    const { formatCur } = useCurrency()
    const { cart } = useCart()

    const values = getValues()
    const products = cart?.products || []
    const subtotal = products.reduce((sum, item) => sum + item.total, 0)
    const discount = products.reduce((sum, item) => sum + (item.total - item.discountedTotal), 0)
    const total = subtotal - discount

    const isCard = values.paymentMethod === 'card'
    const last4 = String(values.cardNumber || '').replace(/\D/g, '').slice(-4)
    const fullName = [values.firstName, values.lastName].filter(Boolean).join(' ')
    const cityLine = [values.city, values.state, values.zip].filter(Boolean).join(', ')

    const placeOrder = () => {
        reset()
        localStorage.removeItem('cart')
        navigate('/checkout/summary', { replace: true })
    }

    return (
        <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 30, height: 30, fontSize: 14, fontWeight: 700 }}>3</Avatar>
                <Box>
                    <Typography variant="h6">Review & Place Order</Typography>
                    <Typography variant="body2" color="text.secondary">Double-check everything before you confirm</Typography>
                </Box>
            </Box>

            <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>
                Items in your order ({cart?.totalQuantity || 0})
            </Typography>

            {products.length === 0 ? (
                <Box sx={{ py: 4, textAlign: 'center' }}>
                    <Typography color="text.secondary">Your cart is empty.</Typography>
                    <Button component="a" href="/" variant="contained" sx={{ mt: 2 }}>Start Shopping</Button>
                </Box>
            ) : (
                products.map((prod) => (
                    <Box key={prod.id} sx={{ display: 'flex', gap: 2, alignItems: 'center', py: 1.5 }}>
                        <Box sx={{ position: 'relative', flexShrink: 0 }}>
                            <CardMedia component="img" image={prod.thumbnail} alt={prod.title} sx={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 2 }} />
                            <Chip label={prod.quantity} size="small" color="primary" sx={{ position: 'absolute', top: -8, right: -8, height: 22, minWidth: 22, fontWeight: 700 }} />
                        </Box>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>{prod.title}</Typography>
                            <Typography variant="body2" color="text.secondary">
                                {formatCur(prod.price)} each • Qty {prod.quantity}
                            </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{formatCur(prod.discountedTotal)}</Typography>
                            {prod.discountPercentage > 0 && (
                                <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through', display: 'block' }}>
                                    {formatCur(prod.total)}
                                </Typography>
                            )}
                        </Box>
                    </Box>
                ))
            )}

            <Divider sx={{ my: 2 }} />

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Shipping To</Typography>
                        <Button size="small" startIcon={<EditIcon fontSize="small" />} onClick={() => navigate('/checkout/address')}>Edit</Button>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{fullName || '—'}</Typography>
                    <Typography variant="body2" color="text.secondary">{values.address || '—'}</Typography>
                    <Typography variant="body2" color="text.secondary">{cityLine || '—'}</Typography>
                    <Typography variant="body2" color="text.secondary">{values.country || '—'}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{values.email || ''}</Typography>
                    <Typography variant="body2" color="text.secondary">{values.phone || ''}</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Payment Method</Typography>
                        <Button size="small" startIcon={<EditIcon fontSize="small" />} onClick={() => navigate('/checkout/payment')}>Edit</Button>
                    </Box>
                    {isCard ? (
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>Card ending in {last4 || '••••'}</Typography>
                            <Typography variant="body2" color="text.secondary">{values.nameOnCard || ''}</Typography>
                            <Typography variant="body2" color="text.secondary">Expires {values.expiry || '—'}</Typography>
                        </Box>
                    ) : (
                        <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                            {values.paymentMethod === 'cod' ? 'Cash on Delivery' : values.paymentMethod || '—'}
                        </Typography>
                    )}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                        <CheckCircleIcon color="success" fontSize="small" />
                        <Typography variant="caption" color="text.secondary">Payment will be processed securely</Typography>
                    </Box>
                </Grid>
            </Grid>

            <Divider sx={{ my: 2 }} />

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
            <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1.5, pb: 0.5 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Total</Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>{formatCur(total)}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 3, flexWrap: 'wrap' }}>
                <Button type="button" variant="outlined" size="large" startIcon={<ArrowBackIcon />} onClick={() => navigate('/checkout/payment')}>
                    Back to Payment
                </Button>
                <Button type="button" variant="contained" size="large" color="success" disabled={products.length === 0} onClick={placeOrder}>
                    Place Order • {formatCur(total)}
                </Button>
            </Box>
        </Paper>
    )
}