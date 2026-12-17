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
import { useNavigate } from 'react-router'
import { Controller, useFormContext, useFormState, useWatch } from 'react-hook-form'

const cardFields = [
    { name: 'nameOnCard', label: 'Name on Card', placeholder: 'John Doe', grid: { xs: 12 } },
    { name: 'cardNumber', label: 'Card Number', placeholder: '4242 4242 4242 4242', grid: { xs: 12 } },
    { name: 'expiry', label: 'Expiry Date', placeholder: 'MM / YY', grid: { xs: 12, sm: 6 } },
    { name: 'cvv', label: 'CVV', placeholder: '123', grid: { xs: 12, sm: 6 } },
]

const cardRules = {
    nameOnCard: {
        required: 'Account Title is Required',
        pattern: { value: /^[a-zA-Z ]+$/, message: 'Incorrect Title' }
    },
    cardNumber: {
        required: 'Card Number is Required',
        pattern: { value: /^(?:\d[ -]*?){13,19}$/, message: 'Incorrect Card Number' }
    },
    expiry: {
        required: 'Expiry Date is Required',
        pattern: { value: /^(0[1-9]|1[0-2])\/\d{2}$/, message: 'Date is Incorrect' }
    },
    cvv: {
        required: 'CVV is Required',
        pattern: { value: /^\d{3,4}$/, message: 'CVV is Incorrect' }
    }
}

export default function PaymentDetails() {
    const navigate = useNavigate()
    const { control, trigger } = useFormContext()
    const { errors } = useFormState({ control })
    const method = useWatch({ control, name: 'paymentMethod' })

    const handleNext = async () => {
        if (method === 'cod') {
            navigate('/checkout/review')
            return
        }
        const isValid = await trigger(['nameOnCard', 'cardNumber', 'expiry', 'cvv'])
        if (isValid) navigate('/checkout/review')
    }

    return (
        <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 30, height: 30, fontSize: 14, fontWeight: 700 }}>2</Avatar>
                <Box>
                    <Typography variant="h6">Payment Details</Typography>
                    <Typography variant="body2" color="text.secondary">How would you like to pay?</Typography>
                </Box>
            </Box>

            <FormControl component="fieldset" sx={{ mb: 3, width: '100%' }}>
                <FormLabel component="legend">Payment Method</FormLabel>
                <Controller
                    name="paymentMethod"
                    control={control}
                    render={({ field }) => (
                        <RadioGroup
                            row
                            value={field.value}
                            onChange={(e, v) => field.onChange(v)}
                            onBlur={field.onBlur}
                            sx={{ mt: 1, gap: 1.5 }}
                        >
                            <FormControlLabel value="card" control={<Radio />} label="Card" sx={{ border: 1.5, borderColor: method === 'card' ? 'primary.main' : 'divider', borderRadius: 3, px: 1.5, py: 0.5, m: 0, bgcolor: method === 'card' ? 'action.selected' : 'transparent' }} />
                            <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" sx={{ border: 1.5, borderColor: method === 'cod' ? 'primary.main' : 'divider', borderRadius: 3, px: 1.5, py: 0.5, m: 0, bgcolor: method === 'cod' ? 'action.selected' : 'transparent' }} />
                        </RadioGroup>
                    )}
                />
            </FormControl>

            {method === 'card' && (
                <Grid container spacing={2}>
                    {cardFields.map((field) => (
                        <Grid size={field.grid} key={field.name}>
                            <Controller
                                name={field.name}
                                control={control}
                                rules={cardRules[field.name]}
                                render={({ field: { onChange, onBlur, value, ref } }) => (
                                    <TextField
                                        fullWidth
                                        value={value ?? ''}
                                        onChange={onChange}
                                        onBlur={onBlur}
                                        inputRef={ref}
                                        label={field.label}
                                        placeholder={field.placeholder}
                                        type={field.name === 'cvv' ? 'password' : 'text'}
                                        error={Boolean(errors?.[field.name])}
                                        helperText={errors?.[field.name]?.message || ' '}
                                        slotProps={field.name === 'cardNumber' ? { input: { endAdornment: <CreditCardIcon color="action" /> } } : undefined}
                                    />
                                )}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            {method === 'cod' && (
                <Typography variant="body2" color="text.secondary">
                    You will pay in cash when your order arrives.
                </Typography>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 3.5, flexWrap: 'wrap' }}>
                <Button type="button" variant="outlined" size="large" onClick={() => navigate('/checkout/address')}>
                    Back to Shipping
                </Button>
                <Button type="button" variant="contained" size="large" onClick={handleNext}>
                    Continue to Review
                </Button>
            </Box>
        </Paper>
    )
}