import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { ErrorOutlined } from '@mui/icons-material'

export default function Error({ title , message }) {
    return <Box sx={{ minWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', p: 3, gap: 2 }}>
        <ErrorOutlined color='error' sx={{ fontSize: 64 }} />
        <Typography variant='h5' sx={{ fontWeight: 700 }}>
            {title || 'Something went wrong'}
        </Typography>
        <Typography variant='body1' color='text.secondary' sx={{ maxWidth: 400 }}>
            {message || 'Please try again later'}
        </Typography>
    </Box>
} 