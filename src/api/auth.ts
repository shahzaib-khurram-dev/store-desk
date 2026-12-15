import axios from 'axios'
import { api } from './axios'

type Data = Record<string, any>

export async function loginUser(username: string | any, password: string | any) {
    const data: Data = await api.post('/auth/login', { username, password })
    if (data?.message) throw new Error(data.message)
    localStorage.setItem('credentials', JSON.stringify(data))
    return data
}

export function isLoggedIn() {
    return JSON.parse(localStorage.getItem('credentials')!)
}