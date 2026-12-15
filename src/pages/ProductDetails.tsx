import { useEffect, useState } from 'react'
import {
    Box, Button, Chip, Container, Grid, Rating,
    Typography, Divider, TextField, Card, CardMedia,
    CardContent, Avatar, Stack
} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useLocation, Link, useParams } from 'react-router'
import { fetchProduct, fetchRelatedProducts } from '../api/productApi'
import DetailSkeleton from '../components/DetailSkeleton'
import Error from '../components/Error'
import { useCart } from '../contexts/CartContext'
import { useCurrency } from '../contexts/CurrencyContext'

export default function ProductDetails() {
    const { id } = useParams()
    const location = useLocation()
    const [product, setProduct] = useState(location.state)
    const [related, setRelated] = useState([])
    const [error, setError] = useState(null)
    const [qty, setQty] = useState(1)
    const { handleCart } = useCart()
    const { formatCur } = useCurrency()


    useEffect(() => {
        setQty(1)
        if (product) {
            fetchRelatedProducts(product.category)
        }
        fetchProduct(id)
            .then(data => {
                setProduct(data)
                fetchRelatedProducts(data.category)
                    .then(res => setRelated(res.products))
                    .catch(err => setError(err.message))
            })
            .catch(err => setError(err.message))
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [id])

    if (error) return <Error title="Not Found" message="ID can only be a number in the valid range" />
    if (!product) return <DetailSkeleton />

    const discountedPrice = (product.price * (1 - product.discountPercentage / 100))
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => window.history.back()} sx={{ mb: 2 }}>
                Back
            </Button>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box
                        component="img"
                        src={product.thumbnail}
                        alt={product.title}
                        sx={{ width: '100%', height: 450, objectFit: 'cover', borderRadius: 2, bgcolor: '#f5f5f5' }}
                    />
                    <Grid container spacing={1} sx={{ mt: 1 }}>
                        {product.images?.slice(0, 4).map((img: string, i: number) => (
                            <Grid size={{ xs: 3 }} key={i}>
                                <Box component="img" src={img} sx={{ width: '100%', height: 90, objectFit: 'cover', borderRadius: 1 }} />
                            </Grid>
                        ))}
                    </Grid>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Chip label={product.category} color="primary" size="small" sx={{ mb: 1 }} />
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>{product.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{product.brand}</Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1.5 }}>
                        <Rating value={product.rating} precision={0.5} readOnly />
                        <Typography variant="body2">({product.rating})</Typography>
                        <Typography variant="body2" color="text.secondary">• {product.stock} in stock</Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>{formatCur(discountedPrice)}</Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                            {formatCur(product.price)}
                        </Typography>
                        <Chip label={`-${product.discountPercentage}%`} color="error" size="small" />
                    </Box>

                    <Typography variant="body1" sx={{ my: 2 }}>{product.description}</Typography>

                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 3 }}>
                        <TextField
                            type="number"
                            label="Qty"
                            size="small"
                            value={qty}
                            onChange={e => e.target.value > 0 && setQty(e.target.value)}
                            sx={{ width: 90 }}
                        />
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<AddShoppingCartIcon />}
                            sx={{ flex: 1 }}
                            onClick={_ => handleCart(_, id, qty)}
                        >
                            Add to Cart
                        </Button>
                    </Box>

                    <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {product.tags?.map((tag: string) => (
                            <Chip key={tag} label={tag} variant="outlined" size="small" />
                        ))}
                    </Box>
                </Grid>
            </Grid>

            <Divider sx={{ my: 5 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Reviews ({product.reviews?.length || 0})
            </Typography>

            {!product.reviews?.length ? (
                <Typography color="text.secondary">No reviews yet.</Typography>
            ) : (
                <Stack spacing={3}>
                    {product.reviews.map((review: any, i: number) => (
                        <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                            <Avatar sx={{ bgcolor: 'primary.main' }}>
                                {review.reviewerName?.[0]?.toUpperCase()}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{review.reviewerName}</Typography>
                                    <Rating value={review.rating} size="small" readOnly />
                                    <Typography variant="caption" color="text.secondary">
                                        {new Date(review.date).toLocaleDateString()}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                    {review.reviewerEmail}
                                </Typography>
                                <Typography variant="body1" sx={{ mt: 1 }}>{review.comment}</Typography>
                            </Box>
                        </Box>
                    ))}
                </Stack>
            )}

            <Divider sx={{ my: 5 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                You may also like
            </Typography>

            <Grid container spacing={2}>
                {related.map((item: any) => {
                    const discountedPrice = (item.price * (1 - item.discountPercentage / 100))
                    return item.id != id && <Grid size={{ xs: 12, md: 3, sm: 6 }} key={item.id}>
                        <Card
                            component={Link}
                            to={`/products/${item.id}`}
                            state={item}
                            sx={{ textDecoration: 'none', height: '100%', display: 'block', '&:hover': { boxShadow: 4 } }}
                        >
                            <CardMedia component="img" height="180" image={item.thumbnail} alt={item.title} sx={{ objectFit: 'cover' }} />
                            <CardContent>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }} noWrap>
                                    {item.title}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                                    <Rating value={item.rating} size="small" readOnly />
                                    <Typography variant="caption" color="text.secondary">({item.rating})</Typography>
                                </Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, color: 'text.primary' }}>
                                    {formatCur(discountedPrice)}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                })}
            </Grid>
        </Container>
    )
}