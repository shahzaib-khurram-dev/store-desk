import { useQuery } from '@tanstack/react-query'
import { fetchProduct } from '../api/productApi'

export function useProductDetails(id: string, initialData: any) {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProduct(id),
        initialData: initialData && String(initialData.id) === String(id) ? initialData : undefined,
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false
    })
}