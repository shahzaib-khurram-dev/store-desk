import { useQuery } from '@tanstack/react-query'
import { fetchRelatedProducts } from '../api/productApi'

export function useRelated(category: string) {

    return useQuery({
        queryKey: ['related', category],
        queryFn: ({ signal }) => fetchRelatedProducts(category, signal),
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    })
}