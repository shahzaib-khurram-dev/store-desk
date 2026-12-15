import { Outlet, useNavigate } from 'react-router'
import AdminHeader from '../components/AdminHeader'
import { Suspense, useEffect } from 'react'
import { isLoggedIn } from '../api/auth'
import ErrorBoundary from '../components/ErrorBoundary'

export default function AdminLayout() {
    const navigate = useNavigate()

    useEffect(() => {
        !isLoggedIn() && navigate('/login', { state: { from: '/cart' } })
    }, [])

    return (
        <>
            <AdminHeader />
            <ErrorBoundary>
                <Suspense fallback="loading">
                    <Outlet />
                </Suspense>
            </ErrorBoundary>
        </>
    )
}