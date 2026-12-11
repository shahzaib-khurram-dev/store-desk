import { refreshAccessToken } from "./auth"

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

    const res = await fetch(FINAL_URL, { signal: signal })
    if (!res.ok) throw new Error('Failed to Load Products')
    const products = await res.json()
    return products
}

export async function fetchCategories() {
    return await (await fetch(`${BASE_URL}/products/category-list`)).json()
}

export async function fetchProduct(id: any) {
    const res = await fetch(`${BASE_URL}/products/${id}`)
    if (!res.ok) throw new Error("Couldn't find product")
    return await res.json()
}

export async function fetchRelatedProducts(category: string) {
    const res = await fetch(`${BASE_URL}/products/category/${category}`)
    if (!res.ok) throw new Error("No related Products")
    return await res.json()
}

export async function updateProduct(id: number, data: any) {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Couldn't update product")
    return await res.json()
}

export async function addProduct(data: any) {
    const res = await fetch(`${BASE_URL}/products/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error("Couldn't add product")
    return await res.json()
}

export async function deleteProduct(id: number, retry = 0) {
    const cred = JSON.parse(localStorage.getItem('credentials'))
    const res = await fetch(`${BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${cred.accessToken}`
        }
    })
    if (res.status === 401) {
        if (retry > 1) throw new Error("Couldn't delete roducts")
        await refreshAccessToken()
        return await deleteProduct(id, retry + 1)
    }
    const data = await res.json()
    return data
}