import { createContext, useContext, useState } from 'react'
import { addToCart, editCart } from '../api/cartApi'

const CartContext = createContext(null)

export default function CartProvider({ children }) {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')))
    const [cartId, setCartId] = useState(JSON.parse(localStorage.getItem('cart')!)?.id)

    function handleCart(_, id, quantity, toDecrease = false) {
        if (cartId) {
            const ind = cart?.products?.findIndex(el => el.id === id)
            if (ind >= 0) {
                const updatedCart = [...cart.products]
                if (quantity === 0)
                    updatedCart[ind].quantity = 0
                else
                    toDecrease ? --updatedCart[ind].quantity : ++updatedCart[ind].quantity
                editCart(cartId, updatedCart)
                    .then(res => {
                        if (res.code === 'TOKEN_EXPIRED') return
                        setCart(res)
                    })
            } else {
                editCart(cartId, [...cart.products, { id, quantity }])
                    .then(res => {
                        if (res.code === 'TOKEN_EXPIRED') return
                        setCart(res)
                    })
            }
        }
        else {
            editCart({ id, quantity })
                .then(res => {
                    if (res.code === 'TOKEN_EXPIRED') return
                    setCartId(res.id)
                    setCart(res)
                })
        }
    }


    return <CartContext.Provider value={{ cart, setCart, cartId, setCartId, handleCart }} >
        {children}
    </CartContext.Provider>
}

export const useCart = () => useContext(CartContext)