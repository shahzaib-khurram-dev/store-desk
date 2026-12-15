import { createContext, useContext, useState } from 'react'
import { editCart } from '../api/cartApi'

const CartContext = createContext(null)

export default function CartProvider({ children }) {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')))
    const [cartId, setCartId] = useState(JSON.parse(localStorage.getItem('cart')!)?.id)

    async function handleCart(_, id, quantity, toDecrease = false) {
        if (cartId) {
            const ind = cart?.products?.findIndex(el => el.id === id)
            if (ind >= 0) {
                const updatedCart = [...cart.products]
                if (quantity === 0)
                    updatedCart[ind].quantity = 0
                else
                    toDecrease ? --updatedCart[ind].quantity : ++updatedCart[ind].quantity
                const res = await editCart(cartId, updatedCart)
                localStorage.setItem('cart', JSON.stringify(res))
                setCart(res)
            } else {
                const res = await editCart(cartId, [...cart?.products, { id, quantity }])
                localStorage.setItem('cart', JSON.stringify(res))
                setCart(res)
            }
        }
        else {
            try {
                const res = await editCart(null, { id, quantity })
                localStorage.setItem('cart', JSON.stringify(res))
                setCartId(res.id)
                setCart(res)
            } catch (err) {
                console.log(err)
            }
        }
    }


    return <CartContext.Provider value={{ cart, setCart, cartId, setCartId, handleCart }} >
        {children}
    </CartContext.Provider>
}

export const useCart = () => useContext(CartContext)