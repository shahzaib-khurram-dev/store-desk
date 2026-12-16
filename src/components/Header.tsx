import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircle from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MoreIcon from '@mui/icons-material/MoreVert';
import { Avatar } from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router';
import { useCart } from '../contexts/CartContext';
import { useTheme } from '@emotion/react';
import { DarkModeOutlined, LightModeOutlined } from '@mui/icons-material';
import { useThemePref } from '../contexts/ThemeContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useProducts } from '../hooks/useProducts';
import { logout } from '../api/auth';

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '20ch',
        },
    },
}));

export default function PrimarySearchAppBar() {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] =
        React.useState<null | HTMLElement>(null);

    const isMenuOpen = Boolean(anchorEl);
    const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);
    const cred = JSON.parse(localStorage.getItem('credentials')!)
    const navigate = useNavigate()
    const location = useLocation()
    const [search, setSearch] = React.useState('')
    const { cart, setCart } = useCart()
    const { toggleMode } = useThemePref()
    const { palette: { mode } } = useTheme()
    const { toggleCurrency, currency } = useCurrency()
    const { setSearchParams } = useProducts()

    const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
        setMobileMoreAnchorEl(null);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };

    const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setMobileMoreAnchorEl(event.currentTarget);
    }

    const menuId = 'primary-search-account-menu';
    const renderMenu = (
        <Menu
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            id={menuId}
            keepMounted
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            open={isMenuOpen}
            onClose={handleMenuClose}
        >
            <MenuItem onClick={handleMenuClose}>{cred ? cred.firstName : <Link style={{ textDecoration: 'none' }} to='/login' state={{ from: location.pathname + location.search }}>Login</Link>}</MenuItem>
            {
                cred && cred.role === 'admin'
                    ? <MenuItem onClick={handleMenuClose}>
                        <Link style={{ textDecoration: 'none', color: 'text.secondary' }} to='/admin' state={{ from: location.pathname + location.search }}>Admin</Link>
                    </MenuItem> : null
            }
            {
                cred && <MenuItem sx={{ bgcolor: 'red', marginInline: '6px', borderRadius: '3.5px' }} onClick={() => {
                    setCart(null)
                    handleMenuClose()
                    logout()
                }}>
                    Logout
                </MenuItem>
            }
        </Menu>
    );

    const mobileMenuId = 'primary-search-account-menu-mobile';
    const renderMobileMenu = (
        <Menu
            anchorEl={mobileMoreAnchorEl}
            anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            id={mobileMenuId}
            keepMounted
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            open={isMobileMenuOpen}
            onClose={handleMobileMenuClose}
        >
            <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/cart') }}>
                <IconButton size="large" aria-label="show cart items" color="inherit">
                    <Badge badgeContent={cart?.totalQuantity || 0} color="error">
                        <ShoppingCartIcon />
                    </Badge>
                </IconButton>
                <p>Cart</p>
            </MenuItem>
            {
                cred && cred.role === 'admin'
                    ? <MenuItem onClick={handleMenuClose}>
                        <Link style={{ textDecoration: 'none' }} to='/admin' state={{ from: location.pathname + location.search }}>Admin</Link>
                    </MenuItem> : null
            }
            <MenuItem>
                {!cred
                    ? <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="primary-search-account-menu"
                        aria-haspopup="true"
                        color="inherit"
                    >
                        <AccountCircle />
                    </IconButton>
                    : <IconButton sx={{ p: 0 }}>
                        <Avatar alt="user avatar" src={cred.image} />
                    </IconButton>
                }
                <p style={{ paddingLeft: '8px' }}>{cred ? cred.firstName : <Link style={{ textDecoration: 'none' }} to='/login'>Login</Link>}</p>
            </MenuItem>
            {
                cred && <MenuItem sx={{ bgcolor: 'red', marginInline: '6px', borderRadius: '3.5px' }} onClick={() => {
                    localStorage.clear()
                    setCart(null)
                    navigate('/', { replace: true })
                    handleMenuClose()
                }}>
                    Logout
                </MenuItem>
            }
        </Menu>
    );

    // function handleInput(e: React.ChangeEvent) {
    //     setSearch(e.target.value)
    //     setSearchParams((prev: any) => {
    //         const newOpt = new URLSearchParams(prev)
    //         e.target.value === ''
    //             ? newOpt.delete('search')
    //             : newOpt.set('search', e.target.value)
    //         return newOpt
    //     })
    //     location.pathname !== '/' && navigate('/')
    // }

    const timer = React.useRef(null)

    function debounceSearch(val: string, delay: number) {
        clearTimeout(timer.current)
        timer.current = setTimeout(() => {
            setSearchParams((prev: any) => {
                const newOpt = new URLSearchParams(prev)
                val === ''
                    ? newOpt.delete('search')
                    : newOpt.set('search', val)
                return newOpt
            })
        }, delay)
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                        sx={{ display: { xs: 'none', sm: 'block' } }}
                    >
                        Store Desk
                    </Typography>
                    <Search>
                        <SearchIconWrapper>
                            <SearchIcon />
                        </SearchIconWrapper>
                        <StyledInputBase
                            value={search}
                            onChange={e => {
                                setSearch(e.target.value)
                                debounceSearch(e.target.value, 400)
                                location.pathname !== '/' && navigate('/')
                            }}
                            placeholder="Search…"
                            inputProps={{ 'aria-label': 'search' }}
                        />
                    </Search>
                    <Box sx={{ flexGrow: 1 }} />
                    <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                        <IconButton size="large" aria-label="show cart items" color="inherit" onClick={() => navigate('/cart')}>
                            <Badge badgeContent={cart?.totalQuantity || 0} color="error">
                                <ShoppingCartIcon />
                            </Badge>
                        </IconButton>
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
                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="primary-search-account-menu"
                            aria-haspopup="true"
                            onClick={handleProfileMenuOpen}
                            color="inherit"
                        >
                            {
                                !cred
                                    ? <AccountCircle />
                                    : <Avatar alt="user avatar" src={cred.image} />
                            }
                        </IconButton>
                    </Box>
                    <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="show more"
                            aria-controls={mobileMenuId}
                            aria-haspopup="true"
                            onClick={handleMobileMenuOpen}
                            color="inherit"
                        >
                            <MoreIcon />
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>
            {renderMobileMenu}
            {renderMenu}
        </Box>
    );
}