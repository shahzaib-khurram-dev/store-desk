import { Box, Card, CardContent, Grid, List, ListItem, Paper, Typography, Avatar, Chip, LinearProgress, Divider, useTheme } from "@mui/material";
import Inventory2Icon from '@mui/icons-material/Inventory2'
import PeopleIcon from '@mui/icons-material/People'
import StarIcon from '@mui/icons-material/Star'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { useAdminDashboard, useAdminUsersFetch } from "../hooks/useAdminDashboard";
import { useCarts } from "../hooks/useCarts";
import { useCurrency } from "../contexts/CurrencyContext";
import { useNavigate } from "react-router";

export default function AdminDashboard() {
    const theme = useTheme()
    const isDark = theme.palette.mode === 'dark'
    const { data: productData } = useAdminDashboard()
    const { data: totalUsers } = useAdminUsersFetch()
    const { data: cartsData } = useCarts()
    const { formatCur } = useCurrency()
    const navigate = useNavigate()
    const ratings = productData?.products.filter(p => p.rating > 0) || []
    const lowStock = productData?.products.filter(p => p.stock < 10) || []
    const avgRating = ratings.length ? (ratings.reduce((acc, cur) => acc + cur.rating, 0) / ratings.length) : 0
    const carts = cartsData?.carts || []
    const totalCartsValue = carts.reduce((sum, c) => sum + (c.discountedTotal || c.total || 0), 0) || 0

    const categories = {}
    productData?.products.forEach(p => {
        categories[p?.category] = (categories[p?.category] || 0) + 1
    })
    const byCategory = Object.entries(categories)?.sort((a, b) => b[1] - a[1]).slice(0, 5)
    const maxCategoryCount = byCategory[0]?.[1] || 1

    const stats = [
        {
            label: 'Total Products', value: productData?.total ?? 0, icon: <Inventory2Icon />,
            bg: isDark ? 'rgba(22,163,74,0.22)' : '#dcfce7',
            color: isDark ? '#4ade80' : '#16a34a',
        },
        {
            label: 'Total Users', value: totalUsers?.total ?? 0, icon: <PeopleIcon />,
            bg: isDark ? 'rgba(255,62,108,0.22)' : '#ffe4ec',
            color: isDark ? '#fb7185' : '#e11d48',
        },
        {
            label: 'Avg Product Rating', value: `${avgRating.toFixed(2)} / 5`, icon: <StarIcon />,
            bg: isDark ? 'rgba(245,158,11,0.22)' : '#fef3c7',
            color: isDark ? '#fbbf24' : '#d97706',
        },
        {
            label: 'Low Stock (< 10)', value: lowStock?.length ?? 0, icon: <WarningAmberIcon />,
            bg: isDark ? 'rgba(239,68,68,0.22)' : '#fee2e2',
            color: isDark ? '#f87171' : '#dc2626',
        },
    ]

    return <Box sx={{ maxWidth: 1100, mx: 'auto', mt: { xs: 2, md: 4 }, px: 2, pb: 4 }}>
        <Typography variant="h5">
            Dashboard
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
            Overview of your store
        </Typography>

        <Grid container spacing={2}>
            {stats.map((stat) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.label}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Typography color="text.secondary" variant="body2">{stat.label}</Typography>
                                <Avatar sx={{ bgcolor: stat.bg, color: stat.color, width: 40, height: 40 }}>
                                    {stat.icon}
                                </Avatar>
                            </Box>
                            <Typography variant="h4" sx={{ mt: 1.5 }}>{stat.value}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>

        <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, md: 5 }}>
                <Paper sx={{ p: 3, height: '100%' }}>
                    <Typography variant="h6" sx={{ mb: 0.5 }}>
                        Top 5 Categories
                    </Typography>
                    <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                        Categories with the most products
                    </Typography>

                    <List disablePadding>
                        {byCategory?.map((c, i) => (
                            <ListItem key={i} sx={{ px: 0, py: 1.2, flexDirection: 'column', alignItems: 'stretch', gap: 0.8 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                    <Avatar sx={{ width: 32, height: 32, fontSize: 14, fontWeight: 700, bgcolor: i === 0 ? 'primary.main' : 'action.selected', color: i === 0 ? 'primary.contrastText' : 'text.primary' }}>
                                        {i + 1}
                                    </Avatar>
                                    <Typography component="span" sx={{ fontWeight: 600, textTransform: 'capitalize', flex: 1 }}>
                                        {c[0]}
                                    </Typography>
                                    <Chip label={`${c[1]} products`} size="small" sx={{ fontWeight: 700 }} />
                                </Box>
                                <LinearProgress variant="determinate" value={(c[1] / maxCategoryCount) * 100} sx={{ height: 6, borderRadius: 999 }} />
                            </ListItem>
                        ))}
                    </List>
                    {byCategory.length === 0 && (
                        <Typography color="text.secondary" variant="body2" sx={{ py: 3, textAlign: 'center' }}>No categories yet.</Typography>
                    )}
                </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
                <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 0.5 }}>
                        <Box>
                            <Typography variant="h6">
                                Recent Carts
                            </Typography>
                            <Typography color="text.secondary" variant="body2">
                                Latest carts from customers
                            </Typography>
                        </Box>
                        <Chip label={`${cartsData?.total || 0} total carts`} size="small" sx={{ fontWeight: 700 }} />
                    </Box>

                    <Box sx={{ mt: 1, maxHeight: 520, overflowY: 'auto', pr: 1 }}>
                        <List disablePadding>
                            {carts.map((cart) => (
                                <Box key={cart.id}>
                                    <ListItem
                                        onClick={() => navigate(`/admin/carts/${cart.id}`, { state: cart })}
                                        sx={{ px: 0, py: 1.5, alignItems: 'flex-start', cursor: 'pointer', borderRadius: 2, '&:hover': { bgcolor: 'action.hover' } }}
                                    >
                                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, mr: 2, color: 'primary.contrastText' }}>
                                            <ShoppingCartIcon fontSize="small" />
                                        </Avatar>
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                                                <Typography component="span" sx={{ fontWeight: 650 }}>Cart #{cart.id} • User {cart.userId}</Typography>
                                                <Typography component="span" sx={{ fontWeight: 750 }}>{formatCur(cart.discountedTotal ?? cart.total)}</Typography>
                                            </Box>
                                            <Typography variant="body2" color="text.secondary" component="span" sx={{ display: 'block', mt: 0.5 }}>
                                                {cart.totalQuantity} items • {cart.totalProducts} products
                                            </Typography>
                                            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 1 }}>
                                                {cart.products?.slice(0, 3).map((item) => (
                                                    <Chip key={item.id} label={`${item.title} × ${item.quantity}`} size="small" variant="outlined" sx={{ maxWidth: 220 }} />
                                                ))}
                                                {cart.products?.length > 3 && (
                                                    <Chip label={`+${cart.products.length - 3} more`} size="small" />
                                                )}
                                            </Box>
                                        </Box>
                                    </ListItem>
                                    <Divider />
                                </Box>
                            ))}
                        </List>

                        {carts.length === 0 && (
                            <Typography color="text.secondary" variant="body2" sx={{ py: 4, textAlign: 'center' }}>Loading Carts.</Typography>
                        )}
                    </Box>

                    {carts.length > 0 && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 1 }}>
                            <Typography variant="body2" color="text.secondary">Value of shown carts</Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 750 }}>{formatCur(totalCartsValue)}</Typography>
                        </Box>
                    )}
                </Paper>
            </Grid>
        </Grid>
    </Box>
}