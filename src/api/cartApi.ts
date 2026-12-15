import { isLoggedIn } from "./auth"
import { api } from "./axios"

export async function editCart(cartId = null, items) {
    try {
        const { id } = await isLoggedIn()
        const method = cartId ? 'put' : 'post'
        const newItems = cartId ? { products: items } : { userId: id, products: [items] }
        const res = await api[method](`/carts/${cartId ? cartId : 'add'}`, newItems)
        console.log(res)
        return res
    } catch (err) {
        console.log(err)
    }
}