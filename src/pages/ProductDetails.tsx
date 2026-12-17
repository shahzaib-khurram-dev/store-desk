import { useEffect, useMemo, useState } from 'react'
import {
    Box, Button, Chip, Container, Grid, Rating,
    Typography, Divider, Card, CardMedia,
    CardContent, Avatar, IconButton
} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { useLocation, Link, useParams } from 'react-router'
import DetailSkeleton from '../components/DetailSkeleton'
import Error from '../components/Error'
import { useCart } from '../contexts/CartContext'
import { useCurrency } from '../contexts/CurrencyContext'
import { useProductDetails } from '../hooks/useProductDetails'
import { useRelated } from '../hooks/useRelated'

export default function ProductDetails() {
    const { id } = useParams()
    const location = useLocation()
    const [qty, setQty] = useState(1)
    const [activeImage, setActiveImage] = useState(0)
    const { handleCart } = useCart()
    const { formatCur } = useCurrency()
    const { data: product, isLoading, isError } = useProductDetails(id, location.state)
    const { data: relatedData } = useRelated(product?.category ?? '')
    const related = relatedData?.products ?? []

    useEffect(() => {
        setQty(1)
        setActiveImage(0)
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [id])

    const images = useMemo(() => {
        if (!product) return []
        const all = [product.thumbnail, ...(product.images || [])]
        return [...new Set(all)].slice(0, 5)
    }, [product])

    if (isError) return <Error title="Not Found" message="ID can only be a number in the valid range" />
    if (isLoading || !product) return <DetailSkeleton />

    const discountedPrice = product.price * (1 - product.discountPercentage / 100)
    const inStock = product.stock > 0
    const lowStock = inStock && product.stock <= 10

    return (
        <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => window.history.back()} sx={{ mb: 2, px: 1 }}>
                Back
            </Button>

            <Grid container spacing={{ xs: 3, md: 5 }}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ position: 'sticky', top: 84 }}>
                        <Box
                            sx={{
                                position: 'relative',
                                borderRadius: 3,
                                overflow: 'hidden',
                                bgcolor: 'background.paper',
                                border: 1,
                                borderColor: 'divider',
                                aspectRatio: '1 / 1',
                            }}
                        >
                            <Box
                                component="img"
                                src={images[activeImage] || product.thumbnail}
                                alt={product.title}
                                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                            {product.discountPercentage > 0 && (
                                <Chip label={`-${Math.round(product.discountPercentage)}% OFF`} color="secondary" sx={{ position: 'absolute', top: 16, left: 16, fontWeight: 700 }} />
                            )}
                        </Box>
                        <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
                            {images.map((img, i) => (
                                <Grid size={{ xs: 3, sm: 2.4 }} key={img + i}>
                                    <Box
                                        component="img"
                                        src={img}
                                        alt=""
                                        onClick={() => setActiveImage(i)}
                                        sx={{
                                            width: '100%',
                                            aspectRatio: '1 / 1',
                                            objectFit: 'cover',
                                            borderRadius: 2,
                                            cursor: 'pointer',
                                            border: 2,
                                            borderColor: activeImage === i ? 'primary.main' : 'divider',
                                            opacity: activeImage === i ? 1 : 0.65,
                                            transition: 'all 0.15s ease',
                                            '&:hover': { opacity: 1 },
                                        }}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1.5 }}>
                        <Chip label={product.category} color="primary" size="small" sx={{ textTransform: 'capitalize', fontWeight: 600 }} />
                        {product.brand && <Chip label={product.brand} variant="outlined" size="small" />}
                    </Box>

                    <Typography variant="h4">{product.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {product.brand} • SKU {product.sku || id}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 2, flexWrap: 'wrap' }}>
                        <Chip
                            icon={<Rating value={1} max={1} readOnly size="small" sx={{ color: '#fff' }} />}
                            label={product.rating?.toFixed(1)}
                            color="success"
                            size="small"
                            sx={{ fontWeight: 700 }}
                        />
                        <Typography variant="body2" color="text.secondary">
                            {product.reviews?.length || 0} reviews
                        </Typography>
                        <Typography variant="body2" color="text.secondary">•</Typography>
                        <Typography variant="body2" color={lowStock ? 'warning.main' : 'success.main'} sx={{ fontWeight: 600 }}>
                            {inStock ? (lowStock ? `Only ${product.stock} left` : `${product.stock} in stock`) : 'Out of stock'}
                        </Typography>
                    </Box>

                    <Divider />

                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, my: 2.5, flexWrap: 'wrap' }}>
                        <Typography variant="h4">{formatCur(discountedPrice)}</Typography>
                        <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through', fontWeight: 500 }}>
                            {formatCur(product.price)}
                        </Typography>
                        <Chip label={`Save ${formatCur(product.price - discountedPrice)}`} color="error" variant="outlined" size="small" sx={{ fontWeight: 700 }} />
                    </Box>

                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
                        {product.description}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'stretch', mt: 3.5, flexWrap: 'wrap' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', border: 1.5, borderColor: 'divider', borderRadius: 999 }}>
                            <IconButton onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
                                <RemoveIcon />
                            </IconButton>
                            <Typography sx={{ minWidth: 36, textAlign: 'center', fontWeight: 700 }}>{qty}</Typography>
                            <IconButton onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))} disabled={qty >= (product.stock || 99)} aria-label="Increase quantity">
                                <AddIcon />
                            </IconButton>
                        </Box>
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<AddShoppingCartIcon />}
                            sx={{ flex: 1, minWidth: 200 }}
                            disabled={!inStock}
                            onClick={(e) => handleCart(e, id, qty)}
                        >
                            {inStock ? 'Add to Cart' : 'Out of Stock'}
                        </Button>
                    </Box>

                    {product.tags?.length > 0 && (
                        <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            {product.tags.map((tag) => (
                                <Chip key={tag} label={tag} variant="outlined" size="small" sx={{ textTransform: 'capitalize' }} />
                            ))}
                        </Box>
                    )}
                </Grid>
            </Grid>

            <Divider sx={{ my: 5 }} />
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 3 }}>
                <Typography variant="h5">Reviews</Typography>
                <Typography variant="body2" color="text.secondary">({product.reviews?.length || 0})</Typography>
            </Box>

            {!product.reviews?.length ? (
                <Typography color="text.secondary">No reviews yet.</Typography>
            ) : (
                <Grid container spacing={2}>
                    {product.reviews.map((review, i) => (
                        <Grid size={{ xs: 12, md: 6 }} key={review.reviewerEmail + i}>
                            <Card sx={{ height: '100%' }}>
                                <CardContent sx={{ display: 'flex', gap: 2 }}>
                                    <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 700 }}>
                                        {review.reviewerName?.[0]?.toUpperCase()}
                                    </Avatar>
                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 650 }}>{review.reviewerName}</Typography>
                                            <Rating value={review.rating} size="small" readOnly />
                                            <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                                                {new Date(review.date).toLocaleDateString()}
                                            </Typography>
                                        </Box>
                                        <Typography variant="caption" color="text.secondary">{review.reviewerEmail}</Typography>
                                        <Typography variant="body2" sx={{ mt: 1, lineHeight: 1.65 }}>{review.comment}</Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {related.length > 0 && (
                <>
                    <Divider sx={{ my: 5 }} />
                    <Typography variant="h5" sx={{ mb: 3 }}>You may also like</Typography>
                    <Grid container spacing={2.5}>
                        {related.filter((item) => String(item.id) !== String(id)).slice(0, 4).map((item) => {
                            const itemDiscounted = item.price * (1 - item.discountPercentage / 100)
                            return (
                                <Grid size={{ xs: 6, sm: 6, md: 3 }} key={item.id}>
                                    <Card
                                        component={Link}
                                        to={`/products/${item.id}`}
                                        state={item}
                                        sx={{ textDecoration: 'none', height: '100%', display: 'block', transition: 'all 0.2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 } }}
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
                                            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 1 }}>
                                                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                    {formatCur(itemDiscounted)}
                                                </Typography>
                                                {item.discountPercentage > 0 && (
                                                    <Typography variant="caption" color="error.main" sx={{ fontWeight: 700 }}>
                                                        -{Math.round(item.discountPercentage)}%
                                                    </Typography>
                                                )}
                                            </Box>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            )
                        })}
                    </Grid>
                </>
            )}
        </Container>
    )
}