import { isLoggedIn, refreshAccessToken } from "./auth"

const BASE_URL = import.meta.env.VITE_API_URL

export async function addToCart(items) {
    const { id, accessToken } = await isLoggedIn()
    let res = await fetch(`${BASE_URL}/carts/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
            userId: id,
            products: [items]
        })
    })
    if (res.status === 401) {
        await refreshAccessToken()
        res = await addToCart(items)
    }
    const data = await res.json()
    localStorage.setItem('cart', JSON.stringify(data))
    return data
}

export async function editCart(cartId = null, items) {
    const { id, accessToken } = await isLoggedIn()
    const newItems = cartId ? { products: items } : { userId: id, products: [items] }
    let res = await fetch(`${BASE_URL}/carts/${cartId ? cartId : 'add'}`, {
        method: `${cartId ? 'PUT' : 'POST'}`,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(newItems)
    })
    if (res.status === 401) {
        await refreshAccessToken()
        res = await editCart(cartId, items)
        const data = await res.json()
        localStorage.setItem('cart', JSON.stringify(data))
        return data
    }
    const data = await res.json()
    localStorage.setItem('cart', JSON.stringify(data))
    return data
}