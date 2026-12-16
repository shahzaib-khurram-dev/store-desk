import { useQuery } from '@tanstack/react-query'
import { getAdminDashboardInfo, getUsers } from '../api/adminApi'

export function useAdminDashboard() {
    return useQuery({
        queryKey: ['adminDashboardInfo'],
        queryFn: getAdminDashboardInfo,
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    })
}

export function useAdminUsersFetch() {
    return useQuery({
        queryKey: ['adminUserInfo'],
        queryFn: getUsers,
        staleTime: Infinity,
        gcTime: Infinity,
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    })
}