import { AppBar, Toolbar, Typography, Button, Box, IconButton, useTheme, useMediaQuery, Avatar, Tooltip } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import Inventory2Icon from '@mui/icons-material/Inventory2'
import { NavLink, useNavigate } from 'react-router'
import { DarkModeOutlined, LightModeOutlined, Logout } from '@mui/icons-material'
import { useCurrency } from '../contexts/CurrencyContext'
import { useThemePref } from '../contexts/ThemeContext'
import { logout } from '../api/auth'

export default function AdminHeader() {
    const navigate = useNavigate()
    const cred = JSON.parse(localStorage.getItem('credentials')!)
    const { toggleCurrency, currency } = useCurrency()
    const { toggleMode } = useThemePref()
    const { palette: { mode } } = useTheme()
    const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))

    const navSx = {
        color: 'text.secondary',
        fontWeight: 600,
        px: 1.5,
        py: 0.8,
        borderRadius: 2,
        minWidth: 0,
        whiteSpace: 'nowrap',
        '&.active': { bgcolor: 'background.paper', color: 'text.primary', boxShadow: 1 },
    }

    return (
        <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
            <Toolbar sx={{ maxWidth: 1100, width: '100%', mx: 'auto', px: { xs: 1.5, sm: 2 }, gap: 1, minHeight: { xs: 60, sm: 68 } }}>
                <Box
                    sx={{ display: 'flex', alignItems: 'center', gap: 1, flexGrow: 1, minWidth: 0, cursor: 'pointer' }}
                    onClick={() => navigate('/admin')}
                >
                    <Avatar src={cred?.image} sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14, fontWeight: 700, flexShrink: 0 }}>
                        {cred?.firstName?.[0] || 'A'}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h6" sx={{ lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            Admin
                        </Typography>
                        {!isMobile && (
                            <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1, display: 'block' }}>
                                {cred?.firstName ? `${cred.firstName} ${cred.lastName || ''}`.trim() : 'Store Manager'}
                            </Typography>
                        )}
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', bgcolor: 'action.hover', p: 0.5, borderRadius: 2.5, flexShrink: 0 }}>
                    {isMobile ? (
                        <>
                            <Tooltip title="Dashboard">
                                <IconButton component={NavLink} to="/admin" end size="small" sx={{ color: 'text.secondary', borderRadius: 1.5, '&.active': { bgcolor: 'background.paper', color: 'text.primary' } }}>
                                    <DashboardIcon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                            <Tooltip title="Products">
                                <IconButton component={NavLink} to="/admin/products" size="small" sx={{ color: 'text.secondary', borderRadius: 1.5, '&.active': { bgcolor: 'background.paper', color: 'text.primary' } }}>
                                    <Inventory2Icon fontSize="small" />
                                </IconButton>
                            </Tooltip>
                        </>
                    ) : (
                        <>
                            <Button component={NavLink} to="/admin" end startIcon={<DashboardIcon />} sx={navSx}>
                                Dashboard
                            </Button>
                            <Button component={NavLink} to="/admin/products" startIcon={<Inventory2Icon />} sx={navSx}>
                                Products
                            </Button>
                        </>
                    )}
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center', flexShrink: 0 }}>
                    <Tooltip title={`Switch to ${currency === 'pkr' ? 'USD' : 'PKR'}`}>
                        <IconButton size="small" onClick={toggleCurrency} sx={{ border: 1, borderColor: 'divider', borderRadius: 2, px: 1, fontSize: 13, fontWeight: 700 }}>
                            {currency === 'pkr' ? 'USD' : 'PKR'}
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                        <IconButton size="small" onClick={toggleMode} sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}>
                            {mode === 'light' ? <DarkModeOutlined fontSize="small" /> : <LightModeOutlined fontSize="small" />}
                        </IconButton>
                    </Tooltip>
                    {isMobile ? (
                        <Tooltip title="Logout">
                            <IconButton
                                size="small"
                                onClick={() => logout()}
                                sx={{ border: 1, borderColor: 'divider', borderRadius: 2, color: 'text.secondary', '&:hover': { bgcolor: 'error.main', color: 'white', borderColor: 'error.main' } }}
                            >
                                <Logout fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    ) : (
                        <Button
                            onClick={() => logout()}
                            startIcon={<Logout />}
                            sx={{ color: 'text.secondary', fontWeight: 600, px: 1.5, borderRadius: 2, '&:hover': { bgcolor: 'error.main', color: 'white' } }}
                        >
                            Logout
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    )
}