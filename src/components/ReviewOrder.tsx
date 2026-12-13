import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import CardMedia from '@mui/material/CardMedia'
import Divider from '@mui/material/Divider'
import { useNavigate } from 'react-router'
import { useCheckout } from '../contexts/CheckoutContext'
import { useCart } from '../contexts/CartContext'
import { useCurrency } from '../contexts/CurrencyContext'

export default function ReviewOrder() {
    const navigate = useNavigate()
    const { details } = useCheckout()
    const { formatCur } = useCurrency()
    const { cart } = useCart()

    return <Paper component="form" sx={{ p: 3, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 28, height: 28, fontSize: 14 }}>3</Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Review & Place Order</Typography>
        </Box>

        <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>Items in your order</Typography>
        {
            cart?.products?.map(prod => {
                return <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', py: 1.5 }} key={prod.id}>
                    <CardMedia component="img" image="" alt="" sx={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 2 }} />
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{prod.title}</Typography>
                        <Typography variant="body2" color="text.secondary">Quantity: {prod.quantity}</Typography>
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{formatCur(prod.discountedTotal)}</Typography>
                </Box>
            })
        }
        <Divider sx={{ my: 2 }} />

        <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }} gutterBottom>Shipping To</Typography>
                <Typography variant="body2" color="text.secondary">{details?.shipping?.firstName} {details?.shipping?.lastName}</Typography>
                <Typography variant="body2" color="text.secondary">{details?.shipping?.address}</Typography>
                <Typography variant="body2" color="text.secondary">{details?.shipping?.city}{details?.shipping?.state}{details?.shipping?.zip}</Typography>
                <Typography variant="body2" color="text.secondary">{details?.shipping?.country}</Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }} gutterBottom>Payment Method</Typography>
                <Typography variant="body2" color="text.secondary">
                    {details?.payment?.paymentMethod === 'card'
                        ? `Card ending in ${details?.payment?.cardNumber?.slice(-4)}}`
                        : `${details?.payment?.paymentMethod}`}
                </Typography>
            </Grid>
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button type="button" variant="outlined" size="large" onClick={(_ => {
                navigate('/checkout/payment')
            })}>Back to Payment</Button>
            <Button type="submit" variant="contained" size="large" color="success" onClick={e => {
                e.preventDefault()
                navigate('/checkout/summary', { replace: true })
            }}>
                Place Order
            </Button>
        </Box>
    </Paper>
}