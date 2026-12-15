import Product from '../components/Product'
import Pagination from '@mui/material/Pagination'
import Box from '@mui/material/Box'
import { Grid } from '@mui/material'
import { Link, useOutletContext } from 'react-router'
import CategoryMenu from '../components/CategoryMenu'
import Filters from '../components/Filters'
import ShimmerCard from '../components/ShimmerCard'
import { useEffect, useState } from 'react'
import { fetchProducts } from '../api/productApi'
import Error from '../components/Error'

export default function Home() {
    const { data, options, setData, setOptions, cart, setCart } = useOutletContext()
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()
        fetchProducts(options, controller.signal)
            .then(data => setData(data))
            .catch(err => !controller.signal.aborted && setError(err.message))

        return () => controller.abort()
    }, [options])
    return <>
        <Box sx={{ mt: '2rem', mx: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Filters setOptions={setOptions} options={options} />
            <CategoryMenu setOptions={setOptions} />
        </Box>
        <Grid container spacing={2} sx={{ margin: "2rem 1rem 0 1rem" }}>
            {
                error
                    ? <Error title="Failed to load product" message="try again later" />
                    : data
                        ? data.products.map((product: any) => {
                            const discountedPrice = (product.price * (1 - product.discountPercentage / 100))
                            return <Grid size={{ xs: 6, md: 4, sm: 3 }} key={product.id} >
                                <Link to={`/products/${product.id}`}
                                    state={product}
                                    style={{ textDecoration: 'none' }}
                                    onClick={e => e.target.closest('button') && e.preventDefault()}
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
                        })
                        : <ShimmerCard />
            }
        </Grid>
        <Box sx={{ display: "flex", justifyContent: "center", width: "100%", marginBlock: "2rem" }}>
            <Pagination
                count={Math.ceil(data?.total / 12)}
                variant="outlined"
                page={options.get('page') ? Number(options.get('page')) : 1}
                color="primary"
                onChange={(e, v) => setOptions(prev => {
                    const newPage = new URLSearchParams(prev)
                    newPage.set('page', v.toString())
                    return newPage
                })}
            />
        </Box>
    </>
}