import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx'
import Home from './pages/Home.tsx'
import Login from './pages/Login.tsx'
import Cart from './pages/Cart.tsx'
import ProductDetails from './pages/ProductDetails.tsx'
import CartProvider from './contexts/CartContext.tsx'
import CheckoutProvider from './contexts/CheckoutContext.tsx'
import ErrorBoundary from './components/ErrorBoundary.tsx'
import AppThemeProvider from './contexts/ThemeContext.tsx'
import CurrencyProvider from './contexts/CurrencyContext.tsx'
import { syncTabs } from './api/auth.ts';
import CartDetails from './components/cartDetails.tsx';
import Toast from './components/Toast.tsx';

const Checkout = lazy(() => import('./pages/Checkout.tsx'))
const ShippingAddress = lazy(() => import('./components/ShippingAddress.tsx'))
const PaymentDetails = lazy(() => import('./components/PaymentDetails.tsx'))
const ReviewOrder = lazy(() => import('./components/ReviewOrder.tsx'))
const Summary = lazy(() => import('./pages/Summary.tsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.tsx'))
const AdminProducts = lazy(() => import('./pages/AdminProducts.tsx'))
const AdminLayout = lazy(() => import('./pages/AdminLayout.tsx'))

const queryClient = new QueryClient();
syncTabs()
const router = createBrowserRouter([
  {
    path: '/',
    element: <ErrorBoundary>
      <CartProvider>
        <App />
      </CartProvider>
    </ErrorBoundary>,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/products/:id',
        element: <ProductDetails />
      },
      {
        path: '/cart',
        element: <Cart />
      },
      {
        path: '/checkout',
        element: <ErrorBoundary>
          <CheckoutProvider>
            <CartProvider>
              <Checkout />
            </CartProvider>
          </CheckoutProvider>
        </ErrorBoundary>,
        children: [
          {
            index: true,
            element: <ShippingAddress />
          },
          {
            path: '/checkout/address',
            element: <ShippingAddress />
          },
          {
            path: '/checkout/payment',
            element: <PaymentDetails />
          },
          {
            path: '/checkout/review',
            element: <ReviewOrder />
          },
          {
            path: '/checkout/summary',
            element: <Summary />
          }
        ]
      }
    ]
  },
  {
    path: '/login',
    element: <ErrorBoundary>
      <Login />
    </ErrorBoundary>
  },
  {
    path: '/admin',
    element: <ErrorBoundary>
      <AdminLayout />
    </ErrorBoundary>,
    children: [
      {
        index: true,
        element: <AdminDashboard />
      },
      {
        path: '/admin/products',
        element: <AdminProducts />
      },
      {
        path: '/admin/carts/:id',
        element: <CartDetails />
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Toast />
      <AppThemeProvider>
        <CurrencyProvider>
          <RouterProvider router={router}>
          </RouterProvider>
        </CurrencyProvider>
      </AppThemeProvider>
    </QueryClientProvider>
  </StrictMode >
)