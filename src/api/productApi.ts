import { api } from "./axios"

export async function fetchProducts(options: URLSearchParams, signal: AbortSignal) {
    const search = options.get('search')
    const category = options.get('category')
    const sortBy = options.get('sortBy')
    const order = options.get('order')
    const page = Number(options.get('page') ?? 1)
    const limit = 12
    const skip = (page - 1) * limit

    let url = '/products'
    if (search) url = '/products/search'
    else if (category) url = `/products/category/${category}`

    const res = await api.get(url, {
        signal,
        params: {
            q: search || undefined,
            sortBy: sortBy || undefined,
            order: order || undefined,
            limit,
            skip,
        },
    })

    if (res.message) throw new Error('Failed to Load Products')
    return res
}

export const fetchCategories = async () => await api.get('/products/category-list')

export async function fetchProduct(id: any) {
    const res = await api.get(`/products/${id}`)
    if (res.message) throw new Error("Couldn't find product")
    return res
}

export async function fetchRelatedProducts(category: string, signal) {
    const res = await api.get(`/products/category/${category}`, { signal })
    if (res.message) throw new Error("Couldn't find product")
    return res
}

export async function updateProduct(id: number, data: any, retry = 0) {
    const err = {}
    Object.entries(data).forEach(([key, value]) => {
        if ((key === 'title' || key === 'category') && !value) {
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
    const res = await api.put(`/products/${id}`, { ...data, price: parseFloat(data.price), stock: parseInt(data.stock) })
    if (res.message) throw new Error("Couldn't update product")
    return res
}

export async function addProduct(prod: any) {
    const res = await api.post(`/products/add`, prod)
    if (res.message) throw new Error('Could not add product')
    return res
}

export async function deleteProduct(id: number) {
    const res = await api.delete(`/products/${id}`)
    if (res.message) throw new Error('Could not add product')
    return res
}