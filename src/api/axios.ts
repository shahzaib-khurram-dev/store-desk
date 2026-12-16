import axios from 'axios'
<<<<<<< HEAD
const BASE_URL = import.meta.env.VITE_API_URL

export const api = axios.create({ baseURL: BASE_URL })
let refreshPromise: Promise<string> | null = null
=======
import { logout } from './auth'
const BASE_URL = import.meta.env.VITE_API_URL

export const api = axios.create({ baseURL: BASE_URL })
let refreshPromise = null
>>>>>>> 0e06e072478c331ed3003edef97c3a0f13623aca

function getNewToken() {
    if (refreshPromise) return refreshPromise
    refreshPromise = axios.post(`${BASE_URL}/auth/refresh`, {
        refreshToken: JSON.parse(localStorage.getItem('credentials') || '{}').refreshToken,
    }).then(res => {
        const cred = JSON.parse(localStorage.getItem('credentials') || '{}')
        const newCred = res.data
        localStorage.setItem('credentials', JSON.stringify({ ...cred, ...newCred }))
        return newCred.accessToken
    })

    refreshPromise.finally(() => { refreshPromise = null })
    return refreshPromise
}

api.interceptors.request.use((config: any) => {
    if (config.url?.includes('/auth')) {
        config.headers.credentials = 'include'
        if (config.url?.includes('/login')) return config
    }
    if (config.skipAuth) return config
    const cred = JSON.parse(localStorage.getItem('credentials')!)
    config.headers.Authorization = `Bearer ${cred?.accessToken}`
    config.headers.Content = 'application/json'

    return config
})

api.interceptors.response.use(
    (res: any) => res.data,
    async (error: any) => {
        if (!error.response) {
            error.msg = 'No internet. Check your connection'
            return Promise.reject(error.msg)
        }
        const { status, data } = error.response
        switch (status) {
            case 401:
                if (data.code === 'TOKEN_INVALID' || data.code === 'REFRESH_REVOKED') {
<<<<<<< HEAD
                    localStorage.clear()
                    window.location.replace('/login')
=======
                    logout()
>>>>>>> 0e06e072478c331ed3003edef97c3a0f13623aca
                    return Promise.reject(data)
                }
                if (data.code === 'TOKEN_EXPIRED') {
                    try {
                        const newToken = await getNewToken()
                        error.config.headers.Authorization = `Bearer ${newToken}`
                        return api(error.config)
                    } catch (err) {
<<<<<<< HEAD
                        localStorage.clear()
                        window.location.replace('/login')
=======
                        logout()
>>>>>>> 0e06e072478c331ed3003edef97c3a0f13623aca
                        return Promise.reject(err)
                    }
                }
                return Promise.reject(data)
            case 403:
                return Promise.reject(error.response.data)
            case 501:
                return Promise.reject(error.response.data)
            default:
                return Promise.reject(error.response.data)
        }
    }
)