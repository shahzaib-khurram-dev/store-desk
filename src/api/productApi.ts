import { api } from "./axios"

const BASE_URL = import.meta.env.VITE_API_URL

export async function fetchProducts(options: any, signal: AbortSignal) {
    let FINAL_URL = `${BASE_URL}/products`
    const page = options.get('page') ?? 1

    FINAL_URL += options.get('search') ? `/search?q=${options.get('search')}` : ''
    FINAL_URL += !options.get('category')
        ? ''
        : options.get('search')
            ? `&category=${options.get('category')}`
            : `/category/${options.get('category')}`

    if (options.get('sortBy'))
        FINAL_URL += options.get('search') ? `&sortBy=${options.get('sortBy')}` : `?sortBy=${options.get('sortBy')}`

    if (FINAL_URL.includes('sortBy'))
        FINAL_URL += options.get('order') ? `&order=${options.get('order')}` : ''

    FINAL_URL += FINAL_URL.includes('?') ? `&limit=12&skip=${(page - 1) * 12}` : `?limit=12&skip=${(page - 1) * 12}`

    const res = await api.get(FINAL_URL, { signal: signal })
    if (res.message) throw new Error('Failed to Load Products')
    return res
}

export const fetchCategories = async () => await api.get('/products/category-list')

export async function fetchProduct(id: any) {

    const res = await api.get(`/products/${id}`)
    if (res.message) throw new Error("Couldn't find product")
    return res
}

export async function fetchRelatedProducts(category: string) {
    const res = await api.get(`/products/category/${category}`)
    if (res.message) throw new Error("Couldn't find product")
    return res
}

export async function updateProduct(id: number, data: any, retry = 0) {
    const err = {}
    Object.entries(data).forEach(([key, value]) => {
        if ((key === 'title' || key === 'brand' || key === 'category') && !value) {
            err[key] = 'field is required'
            return true
        }
        if (key === 'price' && parseFloat(value || 0) < 0.10) {
            err[key] = 'price is incorrect'
            return true
        }
        if (key === 'stock' && parseInt(value || 0) < 1) {
            err[key] = 'stock is incorrect'
            return true
        }
    })
    if (Object.keys(err).length > 0) return err
    const res = await api.put(`${BASE_URL}/products/${id}`, { ...data, price: parseFloat(data.price), stock: parseInt(data.stock) })
    if (res.message) throw new Error("Couldn't update product")
    return res
}

export async function addProduct(prod: any) {
    const res = await api.post(`/products/add`, prod)
    if (res.message) throw new Error('Could not add product')
    return res
}

export async function deleteProduct(id: number, retry = 0) {
    const res = await api.delete(`/products/${id}`)
    if (res.message) throw new Error('Could not add product')
    return res
}