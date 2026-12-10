import { Box, Button, Divider, Grid, Paper, Typography } from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { useNavigate } from 'react-router'
import { useCheckout } from '../contexts/CheckoutContext'
import { useCart } from '../contexts/CartContext'
import { useEffect, useState } from 'react'

export default function Summary() {
    const { details: prevDetails, setDetails } = useCheckout()
    const { cart: prevCart, setCart } = useCart()
    const [details] = useState(prevDetails)
    const [cart] = useState(prevCart)
    const navigate = useNavigate()

    useEffect(() => {
        localStorage.removeItem('cart')
        localStorage.removeItem('details')
        setCart(null)
        setDetails(null)
    }, [])

    if (!details?.shipping) {
        return <Typography sx={{ p: 4, textAlign: 'center' }}>No order found.</Typography>
    }

    const discount = cart?.products.reduce((sum, item) => sum + (item.total - item.discountedTotal), 0)
    const total = cart?.products.reduce((sum, item) => sum + item.discountedTotal, 0)
    const last4 = details?.payment?.cardNumber?.trim().slice(-4)

    return (
        <Paper sx={{ maxWidth: 700, mx: 'auto', mt: 4, p: 4, borderRadius: 3 }}>
            <Box sx={{ textAlign: 'center' }}>
                <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main' }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
                    Order Placed!
                </Typography>
                <Typography color="text.secondary">
                    Thank you {details.shipping.firstName}, your order is confirmed.
                </Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Order #{details.orderNumber}
                </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle2" sx={{ fontWeight: 700 }} gutterBottom>
                Order Summary
            </Typography>
            {cart.products.map((item) => (
                <Grid container key={item.id} sx={{ py: 1 }}>
                    <Grid size={{ xs: 6 }}>
                        <Typography>{item.title} x {item.quantity}</Typography>
                    </Grid>
                    <Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}>
                        <Typography>$ {item.discountedTotal.toLocaleString()}</Typography>
                    </Grid>
                </Grid>
            ))}

            <Divider sx={{ my: 2 }} />
            <Grid container>
                <Grid size={{ xs: 6 }}><Typography color="text.secondary">Subtotal</Typography></Grid>
                <Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography>$ {cart.total.toLocaleString()}</Typography></Grid>
                <Grid size={{ xs: 6 }}><Typography color="text.secondary">Discount</Typography></Grid>
                <Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography>$ {discount.toLocaleString()}</Typography></Grid>
                <Grid size={{ xs: 6 }}><Typography sx={{ fontWeight: 700 }}>Total</Typography></Grid>
                <Grid size={{ xs: 6 }} sx={{ textAlign: 'right' }}><Typography sx={{ fontWeight: 700 }}>$ {total.toLocaleString()}</Typography></Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Shipping To</Typography>
                    <Typography color="text.secondary">
                        {details.shipping.firstName} {details.shipping.lastName}<br />
                        {details.shipping.address}, {details.shipping.city}<br />
                        {details.shipping.state}, {details.shipping.zip}<br />
                        {details.shipping.phone}
                    </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Payment</Typography>
                    <Typography color="text.secondary">
                        {details.payment?.paymentMethod === 'card'
                            ? `Card ending in ${last4}`
                            : details.payment?.title}
                    </Typography>
                </Grid>
            </Grid>

            <Button
                fullWidth
                variant="contained"
                sx={{ mt: 4 }}
                onClick={() => {
                    localStorage.removeItem('checkoutDetails')
                    navigate('/', { replace: true })
                }}
            >
                Continue Shopping
            </Button>
        </Paper>
    )
}