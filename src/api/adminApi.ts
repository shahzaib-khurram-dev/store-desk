const BASE_URL = import.meta.env.VITE_API_URL

export async function getAdminDashboardInfo() {
    const res = await Promise.all([
        await (await fetch(`${BASE_URL}/products?limit=0`)).json(),
        await (await fetch(`${BASE_URL}/products?sortBy=stock&order=asc&limit=5`)).json()
    ])
    return res
}