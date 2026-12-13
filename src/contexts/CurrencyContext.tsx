import { createContext, useState, useContext } from 'react'

const CurrencyContext = createContext(null)
export const useCurrency = () => useContext(CurrencyContext)

export default function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState(JSON.parse(localStorage.getItem('currency')) || 'pkr')

    const toggleCurrency = () => {
        setCurrency(prev => {
            const newCur = prev === 'usd' ? 'pkr' : 'usd'
            localStorage.setItem('currency', JSON.stringify(newCur))
            return newCur
        })
    }

    const formatCur = arg => currency === 'usd'
        ? `${arg.toLocaleString('en-us', { style: 'currency', currency: 'USD', minimunFractionDigits: 2 })}`
        : `${(Number(arg) * 276).toLocaleString('en-pk', { style: 'currency', currency: 'PKR' })}`

    return <CurrencyContext.Provider value={{ toggleCurrency, formatCur, currency }}>
        {children}
    </CurrencyContext.Provider>
}