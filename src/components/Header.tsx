import * as React from 'react'
import { styled, useTheme } from '@mui/material/styles'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import Badge from '@mui/material/Badge'
import MenuItem from '@mui/material/MenuItem'
import Menu from '@mui/material/Menu'
import SearchIcon from '@mui/icons-material/Search'
import AccountCircle from '@mui/icons-material/AccountCircle'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import MoreIcon from '@mui/icons-material/MoreVert'
import { Avatar, Button, Container } from '@mui/material'
import { Link, useLocation, useNavigate } from 'react-router'
import { useCart } from '../contexts/CartContext'
import { DarkModeOutlined, LightModeOutlined } from '@mui/icons-material'
import { useThemePref } from '../contexts/ThemeContext'
import { useCurrency } from '../contexts/CurrencyContext'
import { useProducts } from '../hooks/useProducts'
import { logout } from '../api/auth'

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 999,
  backgroundColor: theme.palette.action.hover,
  border: `1px solid ${theme.palette.divider}`,
  '&:hover': {
    backgroundColor: theme.palette.action.selected,
  },
  '&:focus-within': {
    borderColor: theme.palette.primary.main,
    backgroundColor: theme.palette.background.paper,
  },
  width: '100%',
  transition: theme.transitions.create(['background-color', 'border-color']),
}))

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.text.secondary,
}))

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: '100%',
    fontSize: '0.95rem',
    '&::placeholder': { color: theme.palette.text.secondary, opacity: 1 },
  },
}))

export default function PrimarySearchAppBar() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null)
  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = React.useState<null | HTMLElement>(null)
  const isMenuOpen = Boolean(anchorEl)
  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl)

  const cred = JSON.parse(localStorage.getItem('credentials')!)
  const navigate = useNavigate()
  const location = useLocation()
  const [search, setSearch] = React.useState('')
  const { cart, setCart } = useCart()
  const { toggleMode } = useThemePref()
  const { palette: { mode } } = useTheme()
  const { toggleCurrency, currency } = useCurrency()
  const { setSearchParams } = useProducts()

  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  function debounceSearch(val: string, delay: number) {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setSearchParams((prev: any) => {
        const newOpt = new URLSearchParams(prev)
        val === '' ? newOpt.delete('search') : newOpt.set('search', val)
        return newOpt
      })
      if (location.pathname !== '/') navigate('/')
    }, delay)
  }

  const handleProfileMenuOpen = (e: React.MouseEvent<HTMLElement>) => setAnchorEl(e.currentTarget)
  const handleMobileMenuClose = () => setMobileMoreAnchorEl(null)
  const handleMenuClose = () => { setAnchorEl(null); handleMobileMenuClose() }
  const handleMobileMenuOpen = (e: React.MouseEvent<HTMLElement>) => setMobileMoreAnchorEl(e.currentTarget)
  const handleLogout = () => { setCart(null); handleMenuClose(); logout() }

  const menuId = 'primary-search-account-menu'
  const renderMenu = (
    <Menu anchorEl={anchorEl} id={menuId} keepMounted open={isMenuOpen} onClose={handleMenuClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{ paper: { sx: { borderRadius: 3, mt: 1, minWidth: 180 } } }}
    >
      <MenuItem onClick={handleMenuClose}>
        {cred ? cred.firstName : <Link style={{ textDecoration: 'none', color: 'inherit' }} to='/login' state={{ from: location.pathname + location.search }}>Login</Link>}
      </MenuItem>
      {cred?.role === 'admin' && (
        <MenuItem onClick={handleMenuClose}>
          <Link style={{ textDecoration: 'none', color: 'inherit' }} to='/admin'>Admin</Link>
        </MenuItem>
      )}
      {cred && <MenuItem sx={{ color: 'error.main', fontWeight: 600 }} onClick={handleLogout}>Logout</MenuItem>}
    </Menu>
  )

  const mobileMenuId = 'primary-search-account-menu-mobile'
  const renderMobileMenu = (
    <Menu anchorEl={mobileMoreAnchorEl} id={mobileMenuId} keepMounted open={isMobileMenuOpen} onClose={handleMobileMenuClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{ paper: { sx: { borderRadius: 3, mt: 1, minWidth: 200 } } }}
    >
      <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/cart') }}>
        <IconButton color="inherit"><Badge badgeContent={cart?.totalQuantity || 0} color="error"><ShoppingCartIcon /></Badge></IconButton>
        <p>Cart</p>
      </MenuItem>
      <MenuItem onClick={toggleMode}>
        <IconButton color="inherit">{mode === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />}</IconButton>
        <p>{mode === 'light' ? 'Dark mode' : 'Light mode'}</p>
      </MenuItem>
      <MenuItem onClick={toggleCurrency}>
        <IconButton color="inherit" sx={{ fontSize: 14, fontWeight: 700 }}>{currency === 'pkr' ? 'USD' : 'PKR'}</IconButton>
        <p>Currency</p>
      </MenuItem>
      {cred?.role === 'admin' && <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/admin') }}><p>Admin</p></MenuItem>}
      {cred && <MenuItem sx={{ color: 'error.main', fontWeight: 600 }} onClick={handleLogout}>Logout</MenuItem>}
      {!cred && <MenuItem onClick={() => { handleMobileMenuClose(); navigate('/login') }}><p>Login</p></MenuItem>}
    </Menu>
  )

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="sticky" color="default" enableColorOnDark>
        <Container maxWidth="lg" disableGutters>
          <Toolbar sx={{ flexWrap: 'wrap', gap: { xs: 1, sm: 2 }, py: { xs: 1, sm: 0.5 }, px: { xs: 2, sm: 3 } }}>
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.02em',
                textDecoration: 'none',
                color: 'text.primary',
                fontSize: { xs: '1.15rem', sm: '1.35rem' },
                order: 1,
              }}
            >
              Store<span style={{ color: '#ff3e6c' }}>Desk</span>
            </Typography>

            <Box sx={{ order: { xs: 3, sm: 2 }, width: { xs: '100%', sm: 'auto' }, flexGrow: { sm: 1 }, maxWidth: { sm: 480 }, mx: { sm: 'auto' } }}>
              <Search>
                <SearchIconWrapper><SearchIcon fontSize="small" /></SearchIconWrapper>
                <StyledInputBase
                  value={search}
                  onChange={e => { setSearch(e.target.value); debounceSearch(e.target.value, 400) }}
                  placeholder="Search products…"
                  inputProps={{ 'aria-label': 'search' }}
                />
              </Search>
            </Box>

            <Box sx={{ flexGrow: 1, order: 2, display: { sm: 'none' } }} />

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5, order: 2 }}>
              <IconButton aria-label="cart" onClick={() => navigate('/cart')}>
                <Badge badgeContent={cart?.totalQuantity || 0} color="error"><ShoppingCartIcon /></Badge>
              </IconButton>
              <Button onClick={toggleCurrency} sx={{ minWidth: 48, fontWeight: 700, color: 'text.primary' }}>
                {currency === 'pkr' ? 'USD' : 'PKR'}
              </Button>
              <IconButton onClick={toggleMode}>
                {mode === 'light' ? <DarkModeOutlined /> : <LightModeOutlined />}
              </IconButton>
              <IconButton onClick={handleProfileMenuOpen}>
                {!cred ? <AccountCircle /> : <Avatar alt="user avatar" src={cred.image} sx={{ width: 32, height: 32 }} />}
              </IconButton>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5, order: 2 }}>
              <IconButton onClick={() => navigate('/cart')}>
                <Badge badgeContent={cart?.totalQuantity || 0} color="error"><ShoppingCartIcon /></Badge>
              </IconButton>
              <IconButton onClick={handleMobileMenuOpen}><MoreIcon /></IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {renderMobileMenu}
      {renderMenu}
    </Box>
  )
}