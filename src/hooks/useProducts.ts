import { useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from '../api/productApi'

export function useProducts() {
    const [searchParams, setSearchParams] = useSearchParams()
    const search = searchParams.get('search') ?? ''
    const category = searchParams.get('category') ?? ''
    const sortBy = searchParams.get('sortBy') ?? ''
    const order = searchParams.get('order') ?? ''
    const page = Number(searchParams.get('page') ?? 1)

    const query = useQuery({
        queryKey: ['products', page, search, category, sortBy, order],
        queryFn: ({ signal }) => fetchProducts(searchParams, signal),
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    })

    return { ...query, page, search, category, sortBy, order, setSearchParams }
}