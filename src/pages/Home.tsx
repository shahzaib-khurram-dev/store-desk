import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Pagination from '@mui/material/Pagination';
import { Link, useOutletContext } from 'react-router';
import CategoryMenu from '../components/CategoryMenu';
import Error from '../components/Error';
import Filters from '../components/Filters';
import Product from '../components/Product';
import ShimmerCard from '../components/ShimmerCard';
import { useProducts } from '../hooks/useProducts';

export default function Home() {
    const { cart, setCart } = useOutletContext();
    const { data, setSearchParams, page } = useProducts();

    const currentPage = Number(page) || 1;
    const totalPages = data ? Math.ceil(data.total / 12) : 0;

    const handlePageChange = (_, value: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', value.toString());
            return next;
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Box sx={{ px: { xs: 2, sm: 3, md: 4 }, py: 3, maxWidth: 1440, mx: 'auto' }}>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'stretch', sm: 'center' },
                    justifyContent: 'space-between',
                    gap: { xs: 2, sm: 4 },
                    width: '100%',
                    mb: 3.5,
                }}
            >
                <Box sx={{ display: 'flex', flexShrink: 0 }}>
                    <Filters />
                </Box>
                <Box sx={{ display: 'flex', flexShrink: 0, ml: { sm: 'auto' }, width: { xs: '100%', sm: 'auto' } }}>
                    <CategoryMenu />
                </Box>
            </Box>

            {!data ? (
                <ShimmerCard />
            ) : data.products.length === 0 ? (
                <Error title="No products found" message="Try clearing filters or choosing another category" />
            ) : (
                <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
                    {data.products.map((product) => {
                        const discountedPrice = product.price * (1 - product.discountPercentage / 100);
                        return (
                            <Grid key={product.id} size={{ xs: 6, sm: 4, md: 3 }}>
                                <Link
                                    to={`/products/${product.id}`}
                                    state={product}
                                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                                    onClick={(e) => {
                                        if ((e.target as HTMLElement).closest('button')) e.preventDefault();
                                    }}
                                >
                                    <Product
                                        id={product.id}
                                        image={product.thumbnail}
                                        title={product.title}
                                        price={discountedPrice}
                                        rating={product.rating}
                                        category={product.category}
                                        cart={cart}
                                        setCart={setCart}
                                    />
                                </Link>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

            {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 2 }}>
                    <Pagination
                        count={totalPages}
                        page={currentPage}
                        onChange={handlePageChange}
                        variant="outlined"
                        color="primary"
                        shape="rounded"
                    />
                </Box>
            )}
        </Box>
    );
}