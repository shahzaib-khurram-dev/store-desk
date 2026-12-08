export async function loginUser(username: string | any, password: string | any) {
    const BASE_URL = import.meta.env.VITE_API_URL
    const res = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username,
            password
        }),
        credentials: 'include',
    })
    const data = await res.json()
    if (data.message) throw new Error(data.message)
    if (!data.accessToken) throw new Error('Failed to Login! Please Try Again')
    localStorage.setItem('credentials', JSON.stringify(data))
    return data
}