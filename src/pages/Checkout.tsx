import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import { Outlet, useLocation } from 'react-router'
import ErrorBoundary from '../components/ErrorBoundary'

export default function Checkout() {
    const location = useLocation()
    const active = location.pathname === '/checkout/address'
        ? 0
        : location.pathname === '/checkout/payment'
            ? 1 : location.pathname === '/checkout/review' ? 2 : ''

    return <Box sx={{ maxWidth: 1100, mx: 'auto', px: 2, py: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }} gutterBottom>
            Checkout
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Complete your order in 3 steps
        </Typography>

        <Stepper activeStep={active} alternativeLabel sx={{ mb: 5 }}>
            <Step>
                <StepLabel>Shipping Address</StepLabel>
            </Step>
            <Step>
                <StepLabel>Payment Details</StepLabel>
            </Step>
            <Step>
                <StepLabel>Review & Place Order</StepLabel>
            </Step>
        </Stepper>

        <Grid container spacing={2} sx={{ alignItems: "center", justifyContent: 'center' }}>
            <Grid size={{ xs: 12, md: 8 }}>
                <Stack spacing={3}>
                    <ErrorBoundary>
                        <Outlet></Outlet>
                    </ErrorBoundary>
                </Stack>
            </Grid>
        </Grid>
    </Box>
}