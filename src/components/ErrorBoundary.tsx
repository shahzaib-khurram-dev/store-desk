import { Component } from 'react'
import { Box, Button, Paper, Typography, Avatar } from '@mui/material'
import ErrorOutlined from '@mui/icons-material/ErrorOutlined'
import RefreshIcon from '@mui/icons-material/Refresh'
import HomeIcon from '@mui/icons-material/Home'

export default class ErrorBoundary extends Component {
    state = { hasError: false, error: null }

    static getDerivedStateFromError(error) {
        return { hasError: true, error }
    }

    componentDidCatch(error, info) {
        console.log(error, info)
    }

    reset = () => {
        this.setState({ hasError: false, error: null })
    }

    render() {
        if (this.state.hasError) {
            return (
                <Box sx={{ maxWidth: 600, mx: 'auto', mt: 8, px: 2 }}>
                    <Paper sx={{ p: 4, borderRadius: 3, textAlign: 'center', borderTop: '4px solid #d32f2f' }}>
                        <Avatar sx={{ width: 56, height: 56, mx: 'auto', mb: 2, bgcolor: '#fdecea' }}>
                            <ErrorOutlined sx={{ color: '#d32f2f', fontSize: 32 }} />
                        </Avatar>

                        <Typography variant="h5" sx={{ fontWeight: 700 }}>
                            Something went wrong
                        </Typography>
                        <Typography color="text.secondary" sx={{ mt: 1 }}>
                            {this.state.error?.message || 'This page crashed. Try again or go back home.'}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', mt: 3 }}>
                            <Button variant="contained" startIcon={<RefreshIcon />} onClick={this.reset}>
                                Try Again
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<HomeIcon />}
                                onClick={() => (window.location.href = '/')}
                            >
                                Go Home
                            </Button>
                        </Box>
                    </Paper>
                </Box>
            )
        }

        return this.props.children
    }
}