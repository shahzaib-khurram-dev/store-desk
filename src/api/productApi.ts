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