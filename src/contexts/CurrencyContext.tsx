import { createContext, useState, useContext } from 'react'

const CurrencyContext = createContext(null)
export const useCurrency = () => useContext(CurrencyContext)

function detectCurrency() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz === 'Asia/Karachi') return 'pkr'

    const region = new Intl.Locale(navigator.language).maximize().region
    if (region === 'PK') return 'pkr'
    return 'usd'
}

export default function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState(() => {
        const saved = JSON.parse(localStorage.getItem('currency') || 'null')
        if (saved) return saved
        return detectCurrency()
    })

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