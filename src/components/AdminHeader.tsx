import { AppBar, Toolbar, Typography, Button, Box, IconButton, useTheme } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Inventory2Icon from '@mui/icons-material/Inventory2'
import { Avatar } from '@mui/material'
import { NavLink, useNavigate } from 'react-router'
import { DarkModeOutlined, LightModeOutlined, Logout } from '@mui/icons-material'
import { useCurrency } from '../contexts/CurrencyContext'
import { useThemePref } from '../contexts/ThemeContext'

export default function AdminHeader() {
    const navigate = useNavigate()
    const cred = JSON.parse(localStorage.getItem('credentials')!)
    const { toggleCurrency, currency } = useCurrency()
    const { toggleMode } = useThemePref()
    const { palette: { mode } } = useTheme()

    return (
        <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
            <Toolbar sx={{ maxWidth: 1100, width: '100%', mx: 'auto', px: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1 }}>
                    <Avatar src={cred?.image} sx={{ width: 32, height: 32, bgcolor: '#1976d2', fontSize: 14, fontWeight: 700 }}>
                    </Avatar>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Admin
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, bgcolor: 'action.hover', p: 0.5, borderRadius: 2 }}>
                    <IconButton
                        size="small"
                        color="inherit"
                        onClick={toggleCurrency}
                    >
                        {
                            currency === 'pkr' ? 'USD' : 'PKR'
                        }
                    </IconButton>
                    <IconButton
                        size="large"
                        color="inherit"
                        onClick={toggleMode}
                    >
                        {
                            mode === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />
                        }
                    </IconButton>
                    <Button
                        onClick={e => {
                            localStorage.clear()
                            navigate('/login', { replace: true })
                        }}
                        startIcon={<Logout />}
                        sx={{
                            color: 'text.secondary',
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 2,
                            borderRadius: 1.5,
                            '&:hover': { bgcolor: 'error.main', color: 'white' },
                        }}
                    >
                        Logout
                    </Button>
                    <Button
                        component={NavLink}
                        to="/admin"
                        end
                        startIcon={<DashboardIcon />}
                        sx={{
                            color: 'text.secondary',
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 2,
                            borderRadius: 1.5,
                            '&.active': { bgcolor: 'background.paper', color: 'text.primary', boxShadow: 1 },
                        }}
                    >
                        Dashboard
                    </Button>
                    <Button
                        component={NavLink}
                        to="/admin/products"
                        startIcon={<Inventory2Icon />}
                        sx={{
                            color: 'text.secondary',
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 2,
                            borderRadius: 1.5,
                            '&.active': { bgcolor: 'background.paper', color: 'text.primary', boxShadow: 1 },
                        }}
                    >
                        Products
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    )
}