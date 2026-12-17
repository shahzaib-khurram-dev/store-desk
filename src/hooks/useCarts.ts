import { useQuery } from '@tanstack/react-query'
import { getCarts, getCartById } from '../api/cartApi'

export function useCarts() {
    return useQuery({
        queryKey: ['carts'],
        queryFn: () => getCarts(0, 0),
        staleTime: 1000 * 60 * 5,
    })
}

export function useCartById(id) {
    return useQuery({
        queryKey: ['cart', id],
        queryFn: () => getCartById(id),
        enabled: !!id,
    })
}