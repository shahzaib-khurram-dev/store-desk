import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import { useNavigate } from 'react-router'
import { Controller, useFormContext, useFormState } from 'react-hook-form'

const fields = [
    { name: 'firstName', label: 'First Name', placeholder: 'John', grid: { xs: 12, sm: 6 }, type: 'text' },
    { name: 'lastName', label: 'Last Name', placeholder: 'Doe', grid: { xs: 12, sm: 6 }, type: 'text' },
    { name: 'email', label: 'Email Address', placeholder: 'john@example.com', grid: { xs: 12 }, type: 'email' },
    { name: 'phone', label: 'Phone Number', placeholder: '+92 300 1234567', grid: { xs: 12 }, type: 'tel' },
    { name: 'address', label: 'Street Address', placeholder: 'House 12, Street 5', grid: { xs: 12 }, type: 'text' },
    { name: 'city', label: 'City', placeholder: 'Mirpur', grid: { xs: 12, sm: 6 }, type: 'text' },
    { name: 'state', label: 'State / Province', placeholder: 'Azad Kashmir', grid: { xs: 12, sm: 6 }, type: 'text' },
    { name: 'zip', label: 'ZIP / Postal Code', placeholder: '10250', grid: { xs: 12, sm: 6 }, type: 'text' },
    { name: 'country', label: 'Country', placeholder: 'Pakistan', grid: { xs: 12, sm: 6 }, type: 'text' },
]

export default function ShippingAddress() {
    const navigate = useNavigate()
    const { control, trigger } = useFormContext()
    const { errors } = useFormState({ control })

    const rules = {
        firstName: {
            required: 'First Name cannot be empty',
            minLength: { value: 2, message: 'min length is 2 chars' },
            maxLength: { value: 20, message: 'max length is 2 chars' }
        },
        lastName: {
            required: 'Last Name cannot be empty',
            minLength: { value: 2, message: 'min length is 2 chars' },
            maxLength: { value: 20, message: 'max length is 2 chars' }
        },
        email: {
            required: 'email cannot be empty',
            pattern: { value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9._]+\.[a-zA-Z]{2,}$/, message: 'Invalid Email' }
        },
        phone: {
            required: 'Phone Number is required',
            pattern: { value: /^\+?\d{9,15}$/, message: 'Invalid Phone Number' }
        },
        address: {
            required: 'Address cannot be empty',
            minLength: { value: 5, message: 'min length is 5 chars' }
        },
        city: {
            required: 'City cannot be empty',
            minLength: { value: 3, message: 'min length is 3 chars' }
        },
        state: {
            required: 'State cannot be empty',
            minLength: { value: 2, message: 'min length is 2 chars' }
        },
        zip: {
            required: 'ZIP code cannot be empty',
            pattern: { value: /^\d{5}$/, message: 'Incorrect zip code' }
        },
        country: {
            required: 'country cannot be empty',
            minLength: { value: 2, message: 'min length is 2 chars' }
        }
    }

    const handleSubmit = async () => {
        const res = await trigger(['firstName', 'lastName', 'email', 'phone', 'address', 'zip', 'country', 'state', 'city'])
        if (res) navigate('/checkout/payment')
    }

    return (
        <Paper sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Grid container spacing={2}>
                {fields.map((field) => (
                    <Grid size={field.grid} key={field.name}>
                        <Controller
                            name={field.name}
                            control={control}
                            rules={rules[field.name]}
                            render={({ field: { onChange, onBlur, value, ref } }) => (
                                <TextField
                                    fullWidth
                                    value={value ?? ''}
                                    onChange={onChange}
                                    onBlur={onBlur}
                                    inputRef={ref}
                                    type={field.type}
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    error={Boolean(errors?.[field.name])}
                                    helperText={errors?.[field.name]?.message || ' '}
                                />
                            )}
                        />
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 3 }}>
                <Button variant="outlined" size="large" onClick={() => navigate('/cart')}>
                    Back to Cart
                </Button>
                <Button onClick={handleSubmit} variant="contained" size="large">
                    Continue to Payment
                </Button>
            </Box>
        </Paper>
    )
}