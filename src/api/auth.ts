const BASE_URL = import.meta.env.VITE_API_URL

export async function loginUser(username: string | any, password: string | any) {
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
    console.log(data)
    return data
}

export async function isLoggedIn() {
    const cred = JSON.parse(localStorage.getItem('credentials'))
    if (!cred || !cred.accessToken)
        return false

    const res = await fetch(`${BASE_URL}/auth/me`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${cred.accessToken}`
        },
        credentials: 'include'
    })
    const data = await res.json()

    return Object.keys(data).length > 0 ? cred : false
}

export async function refreshAccessToken() {
    const cred = JSON.parse(localStorage.getItem('credentials')!)

    const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            refreshToken: cred.refreshToken
        }),
        credentials: 'include'
    })
    const data = await res.json()
    localStorage.setItem('credentials', JSON.stringify({
        ...cred, accessToken: data.accessToken, refreshToken: data.refreshToken
    })
    )
    return 0
}