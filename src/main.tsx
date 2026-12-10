import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { CssBaseline } from '@mui/material'
import App from './App.tsx'
import Home from './pages/Home.tsx'
import Login from './pages/Login.tsx'
import Cart from './pages/Cart.tsx'
import ProductDetails from './pages/ProductDetails.tsx'
import CartProvider from './contexts/CartContext.tsx'
import Checkout from './pages/Checkout.tsx'
import Summary from './pages/Summary.tsx'
import ShippingAddress from './components/ShippingAddress.tsx'
import PaymentDetails from './components/PaymentDetails.tsx'
import ReviewOrder from './components/ReviewOrder.tsx'
import CheckoutProvider from './contexts/CheckoutContext.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <CartProvider>
      <App />
    </CartProvider>,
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
        element: <CheckoutProvider>
          <CartProvider>
            <Checkout />
          </CartProvider>
        </CheckoutProvider>,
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
    element: <Login />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CssBaseline />
    <RouterProvider router={router}>

    </RouterProvider>
  </StrictMode>,
)
