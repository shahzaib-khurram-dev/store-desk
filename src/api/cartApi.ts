import { isLoggedIn } from "./auth"
import { api } from "./axios"

export async function editCart(cartId = null, items) {
    try {
        const { id } = await isLoggedIn() ?? ''
        const method = cartId ? 'put' : 'post'
        const newItems = cartId ? { products: items } : { userId: id, products: [items] }
        const res = await api[method](`/carts/${cartId ? cartId : 'add'}`, newItems)
        console.log(res)
        return res
    } catch (err) {
        console.log(err)
    }
}

export async function getCarts(limit = 10, skip = 0) {
    const res = await api.get(`/carts?limit=${limit}&skip=${skip}`)
    if (res.message) throw new Error("Couldn't get carts data")
    return res
}

export async function getCartById(id) {
    const res = await api.get(`/carts/${id}`)
    if (res.message) throw new Error("Couldn't get cart data")
    return res
}