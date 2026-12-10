import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Avatar from '@mui/material/Avatar'
import TextField from '@mui/material/TextField'
import FormControlLabel from '@mui/material/FormControlLabel'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import RadioGroup from '@mui/material/RadioGroup'
import Radio from '@mui/material/Radio'
import CreditCardIcon from '@mui/icons-material/CreditCard'
import { useCheckout } from '../contexts/CheckoutContext'
import { useNavigate } from 'react-router'
import { useState } from 'react'

export default function PaymentDetails() {
    const navigate = useNavigate()
    const { error, details, setDetails, handleSubmit } = useCheckout()
    const [method, setMethod] = useState(details?.payment?.paymentMethod ?? 'card')

    return <Paper component="form" sx={{ p: 3, borderRadius: 3 }} onSubmit={e => {
        const fields = Object.fromEntries(new FormData(e.target))
        if (handleSubmit(e)) {
            const newDetails = { ...details, payment: fields }
            setDetails(newDetails)
            localStorage.setItem('details', JSON.stringify(newDetails))
            navigate('/checkout/review')
        }
    }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 28, height: 28, fontSize: 14 }}>2</Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Payment Details</Typography>
        </Box>

        <FormControl component="fieldset" sx={{ mb: 3 }}>
            <FormLabel component="legend">Payment Method</FormLabel>
            <RadioGroup row value={method} name="paymentMethod" onChange={(e, v) => {
                setMethod(v)
                console.log(v)
                setDetails(prev => ({ ...prev, payment: { ...prev.payment, paymentMethod: v } }))
            }}>
                <FormControlLabel value="card" control={<Radio />} label="Card" />
                <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" />
            </RadioGroup>
        </FormControl>
        {
            method === 'card' &&
            <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                    <TextField fullWidth required name="nameOnCard" label="Name on Card" placeholder="John Doe" defaultValue={details?.payment?.nameOnCard ?? ''} error={error?.nameOnCard && true} helperText={error?.nameOnCard} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <TextField
                        fullWidth
                        required
                        name="cardNumber"
                        label="Card Number"
                        error={error?.cardNumber && true}
                        helperText={error?.cardNumber}
                        defaultValue={details?.payment?.cardNumber ?? ''}
                        placeholder="4242 4242 4242 4242"
                        slotProps={{ input: { endAdornment: <CreditCardIcon color="action" /> } }}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth required name="expiry" label="Expiry Date" placeholder="MM / YY" defaultValue={details?.payment?.expiry ?? ''} error={error?.expiry && true} helperText={error?.expiry} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth required name="cvv" label="CVV" placeholder="123" type="password" defaultValue={details?.payment?.cvv ?? ''} error={error?.cvv && true} helperText={error?.cvv} />
                </Grid>
            </Grid>
        }
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button type="button" variant="outlined" size="large" onClick={(_ => {
                navigate('/checkout/address')
            })} >Back to Shipping</Button>
            <Button type="submit" variant="contained" size="large" onClick={(_ => {
                if ((details?.payment?.paymentMethod === 'card' && details?.payment?.cardNumber)
                    || details.payment?.paymentMethod === 'cod')
                    navigate('/checkout/review')
            })} >Continue to Review</Button>
        </Box>
    </Paper>
}