import { refreshAccessToken } from "./auth"
import { addProduct } from "./productApi"

const BASE_URL = import.meta.env.VITE_API_URL

export async function getAdminDashboardInfo() {
    const res = await Promise.all([
        fetch(`${BASE_URL}/products?limit=0`).then(r => r.json()),
        fetch(`${BASE_URL}/products?sortBy=stock&order=asc&limit=5`).then(r => r.json())
    ])
    return res
}

export async function getUsers(retry = 0) {
    const cred = JSON.parse(localStorage.getItem('credentials'))
    const res = await fetch(`${BASE_URL}/users`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${cred.accessToken}`
        }
    })
    if (res.status === 401) {
        if (retry >= 1) throw new Error("Couldn't fetch users")
        await refreshAccessToken()
        return await getUsers(retry + 1)
    }
    return await res.json()
}

function validate(obj, err) {
    const rules = {
        title: [
            { required: true, error: 'Title cannot be empty' },
            { minLength: 3, error: 'min length is 3 chars' },
            { maxLength: 50, error: 'max length is 50 chars' },
        ],
        description: [
            { required: true, error: 'Description cannot be empty' },
            { minLength: 10, error: 'min length is 10 chars' },
            { maxLength: 500, error: 'max length is 500 chars' },
        ],
        category: [
            { required: true, error: 'Category is required' },
        ],
        price: [
            { required: true, error: 'Price is required' },
            { pattern: /^\d+(\.\d{1,2})?$/, error: 'Invalid price' },
            { min: 0.10, error: 'Price must be greater than 0' },
            { max: 200000, error: 'Price must be less than 200,000' }
        ],
        stock: [
            { required: true, error: 'Stock is required' },
            { pattern: /^\d+$/, error: 'Stock must be a whole number' },
            { min: 0, error: 'Stock cannot be negative' },
            { max: 200, error: 'Stock cannot exceed 200' }
        ],
    }

    Object.entries(obj).forEach(([key, value]) => {
        rules[key]?.some(rule => {
            {
                if (rule.required && !value.trim()) {
                    err[key] = rule.error
                    return true
                }
                if (rule.minLength && value.trim().length < rule.minLength) {
                    err[key] = rule.error
                    return true
                }
                if (rule.maxLength && value.trim().length > rule.maxLength) {
                    err[key] = rule.error
                    return true
                }
                if (rule.pattern && !rule.pattern.test(value.trim())) {
                    err[key] = rule.error
                    return true
                }
                if (rule.min !== undefined && value < rule.min) {
                    err[key] = rule.error
                    return true
                }
                if (rule.max !== undefined && value > rule.max) {
                    err[key] = rule.error
                    return true
                }
            }
        })
    })
}

export async function handleAdd(e) {
    e.preventDefault()
    const error = {}
    const obj = Object.fromEntries(new FormData(e.target))
    validate(obj, error)
    if (Object.keys(error).length > 0) return error
    const res = await addProduct({ ...obj, price: parseFloat(obj.price), stock: parseInt(obj.stock) })
}