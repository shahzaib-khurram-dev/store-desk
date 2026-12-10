import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useNavigate } from 'react-router'
import { useCheckout } from '../contexts/CheckoutContext'


export default function ShippingAddress() {
    const navigate = useNavigate()
    const { error, details, setDetails, handleSubmit } = useCheckout()
    return <Paper component="form" sx={{ p: 3, borderRadius: 3 }} onSubmit={e => {
        const fields = Object.fromEntries(new FormData(e.target))
        if (handleSubmit(e)) {
            const newDetails = { ...details, shipping: fields }
            setDetails(newDetails)
            localStorage.setItem('details', JSON.stringify(newDetails))
            navigate('/checkout/payment')
        }
    }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 28, height: 28, fontSize: 14 }}>1</Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Shipping Address</Typography>
        </Box>

        <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="firstName" label="First Name" placeholder="John" defaultValue={details?.shipping?.firstName} error={error?.firstName && true} helperText={error?.firstName} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="lastName" label="Last Name" placeholder="Doe" defaultValue={details?.shipping?.lastName} error={error?.lastName && true} helperText={error?.lastName} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <TextField fullWidth required name="email" type="email" label="Email Address" placeholder="john@example.com" defaultValue={details?.shipping?.email} error={error?.email && true} helperText={error?.email} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <TextField fullWidth required name="phone" type="tel" label="Phone Number" placeholder="+92 300 1234567" defaultValue={details?.shipping?.phone} error={error?.phone && true} helperText={error?.phone} />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <TextField fullWidth required name="address" label="Street Address" placeholder="House 12, Street 5" defaultValue={details?.shipping?.address} error={error?.address && true} helperText={error?.address} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="city" label="City" placeholder="Mirpur" defaultValue={details?.shipping?.city} error={error?.city && true} helperText={error?.city} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="state" label="State / Province" placeholder="Azad Kashmir" defaultValue={details?.shipping?.state} error={error?.state && true} helperText={error?.state} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="zip" label="ZIP / Postal Code" placeholder="10250" defaultValue={details?.shipping?.zip} error={error?.zip && true} helperText={error?.zip} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth required name="country" label="Country" placeholder="Pakistan" defaultValue={details?.shipping?.country} error={error?.country && true} helperText={error?.country} />
            </Grid>
        </Grid>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
            <Button type="submit" variant="contained" size="large" onClick={(_ => {
                details.shipping ?? navigate('/checkout/address')
            })}>
                Continue to Payment
            </Button>
        </Box>
    </Paper>
}