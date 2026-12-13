import { Box, Card, CardContent, Grid, List, ListItem, ListItemText, Paper, Typography } from "@mui/material";
import { getAdminDashboardInfo, getUsers } from "../api/adminApi";
import { useEffect, useMemo, useState } from "react";
import Inventory2Icon from '@mui/icons-material/Inventory2'
import PeopleIcon from '@mui/icons-material/People'
import StarIcon from '@mui/icons-material/Star'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import { Avatar, Chip } from '@mui/material'

export default function AdminDashboard() {
    const [productData, setProductData] = useState(null)
    const [sortedByStock, setSortedByStock] = useState(null)
    const [totalUsers, setTotalUsers] = useState(null)
    const ratings = productData?.products.filter(p => p.rating > 0)
    const lowStock = productData?.products.filter(p => p.stock < 10)

    const byCategory = useMemo(() => {
        const categories = {}
        productData?.products.forEach(p => {
            categories[p.category] = (categories[p.category] || 0) + 1
        })
        return Object.entries(categories).sort((a, b) => b[1] - a[1]).slice(0, 5)
    }, [productData])

    useEffect(() => {
        getAdminDashboardInfo().then(res => {
            setProductData(res[0])
            setSortedByStock(res[1])
        })
        getUsers().then(res => {
            console.log('run', res)
            setTotalUsers(res)
        })
    }, [])

    return <Box sx={{ maxWidth: 1100, mx: 'auto', mt: 4, px: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            Dashboard
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
            Overview of your store
        </Typography>

        <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ borderRadius: 3, borderLeft: '4px solid #1976d2' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography color="text.secondary" sx={{ fontSize: 14 }}>Total Products</Typography>
                            <Inventory2Icon sx={{ color: '#1976d2' }} />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>{productData?.total}</Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ borderRadius: 3, borderLeft: '4px solid #9c27b0' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography color="text.secondary" sx={{ fontSize: 14 }}>Total Users</Typography>
                            <PeopleIcon sx={{ color: '#9c27b0' }} />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>{totalUsers?.total}</Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ borderRadius: 3, borderLeft: '4px solid #ed6c02' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography color="text.secondary" sx={{ fontSize: 14 }}>Avg Product Rating</Typography>
                            <StarIcon sx={{ color: '#ed6c02' }} />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
                            {(ratings?.reduce((acc, cur) => acc + cur.rating, 0) / ratings?.length).toFixed(2)}
                            <Typography component="span" color="text.secondary" sx={{ fontSize: 16, ml: 0.5 }}>/ 5</Typography>
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ borderRadius: 3, borderLeft: '4px solid #d32f2f', bgcolor: '#fff5f5' }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography color="text.secondary" sx={{ fontSize: 14 }}>Low Stock (&lt; 10)</Typography>
                            <WarningAmberIcon sx={{ color: '#d32f2f' }} />
                        </Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: '#d32f2f' }}>{lowStock?.length}</Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>

        <Paper sx={{ mt: 3, p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                Top 5 Categories
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: 14, mb: 2 }}>
                Categories with the most products
            </Typography>

            <List disablePadding>
                {byCategory.map((c, i) => (
                    <ListItem
                        key={i}
                        sx={{
                            px: 1.5,
                            py: 1.2,
                            borderRadius: 2,
                            '&:hover': { bgcolor: 'action.hover' },
                        }}
                    >
                        <Avatar sx={{ width: 32, height: 32, fontSize: 14, fontWeight: 700, mr: 2, bgcolor: i === 0 ? '#1976d2' : 'action.selected' }}>
                            {i + 1}
                        </Avatar>
                        <ListItemText
                            primary={
                                <Typography sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                                    {c[0]}
                                </Typography>
                            }
                        />
                        <Chip label={`${c[1]} products`} size="small" sx={{ fontWeight: 700 }} />
                    </ListItem>
                ))}
            </List>
        </Paper>
    </Box>
}