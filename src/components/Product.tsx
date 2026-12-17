import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Chip from "@mui/material/Chip";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import { useCart } from "../contexts/CartContext";
import { useCurrency } from "../contexts/CurrencyContext";
import { useToastStore } from "../store/toastStore";

interface productProp {
    id: number,
    image: string,
    title: string,
    category: string,
    price: number,
    rating: number,
    cart: any,
    setCart: any
}

export default function Product({ id, image, title, category, price, rating }: productProp) {
    const { handleCart } = useCart()
    const { formatCur } = useCurrency()
    const showToast = useToastStore(s => s.showToast)

    return <Card variant="outlined" sx={{
        height: "440px",
        borderRadius: 3,
        border: '1px solid #eee',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s',
        '&:hover': {
            boxShadow: '0px 8px 30px rgba(0,0,0,0.08)',
            transform: 'translateY(-4px)',
            cursor: 'pointer'
        }
    }}>
        <Box sx={{ position: 'relative', bgcolor: '#f7f7f7' }}>
            <Chip label={category} size="small" sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'white', textTransform: 'capitalize' }} />
            <CardMedia
                component="img"
                height="200px"
                image={image}
                alt={title}
                sx={{ objectFit: 'contain' }}
            />
        </Box>
        <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            </Box>
            <Typography variant="subtitle1" sx={{ mt: 1, fontWeight: 600, WebkitLineClamp: 2, overflow: 'hidden', minHeight: 48, lineHeight: 1.3 }}>
                {title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Rating value={rating} precision={0.1} readOnly size="small" />
                <Typography variant="body2" color="text.secondary">
                    {rating}
                </Typography>
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 'auto', pt: 1 }}>
                {formatCur(price)}
            </Typography>
            <Button variant="contained" fullWidth sx={{ mt: 1, borderRadius: 2, textTransform: 'none', fontWeight: 600, py: 1 }}
                onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    showToast('Added to Cart', 'success')
                    handleCart(e, id, 1)
                }}
            >
                Add to Cart
            </Button>
        </CardContent>
    </Card>
}