import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import { createContext, useContext, useMemo, useState } from 'react'

const ThemePrefContext = createContext(null)
export const useThemePref = () => useContext(ThemePrefContext)

export default function AppThemeProvider({ children }) {
    const [mode, setMode] = useState(JSON.parse(localStorage.getItem('theme')) || 'light')
    const toggleMode = () => {
        setMode((prev: string) => {
            const newTheme = prev === 'dark' ? 'light' : 'dark'
            localStorage.setItem('theme', JSON.stringify(newTheme))
            return newTheme
        })
    }
    const theme = useMemo(() => {
        return createTheme({ palette: { mode } })
    }, [mode])

    return <ThemePrefContext.Provider value={{ toggleMode, mode }}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    </ThemePrefContext.Provider>
}