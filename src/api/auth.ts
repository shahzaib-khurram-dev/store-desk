import { api } from './axios'

type Data = Record<string, any>

const channel = new BroadcastChannel('auth')

export async function loginUser(username: string | any, password: string | any) {
    const data: Data = await api.post('/auth/login', { username, password })
    if (data?.message) throw new Error(data.message)
    localStorage.setItem('credentials', JSON.stringify(data))
    return data
}

export function isLoggedIn() {
    return JSON.parse(localStorage.getItem('credentials')!)
}

export function logout() {
    channel.postMessage({ type: 'LOGOUT' })
    localStorage.removeItem('credentials')
    window.location.replace('/')
}

export function syncTabs() {
    channel.onmessage = e => {
        if (e.data.type === 'LOGOUT') {
            localStorage.removeItem('credentials')
            window.location.replace('/')
        }
    }
}