import { createTheme, CssBaseline, ThemeProvider, responsiveFontSizes } from '@mui/material'
import { createContext, useContext, useEffect, useState } from 'react'

const ThemePrefContext = createContext(null)
export const useThemePref = () => useContext(ThemePrefContext)

export default function AppThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('theme')) || 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(mode))
  }, [mode])

  const toggleMode = () => {
    setMode((prev) => prev === 'dark' ? 'light' : 'dark')
  }

  const isDark = mode === 'dark'

  const layout = createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#ffffff' : '#0f0f0f',
        light: isDark ? '#ffffff' : '#2a2a2a',
        dark: isDark ? '#a8a8ad' : '#000000',
        contrastText: isDark ? '#000000' : '#ffffff',
      },
      secondary: {
        main: '#ff3e6c',
        light: '#ff6b8a',
        dark: '#d9264f',
        contrastText: '#ffffff',
      },
      background: {
        default: isDark ? '#000000' : '#f7f5f2',
        paper: isDark ? '#1c1c1f' : '#ffffff',
      },
      text: {
        primary: isDark ? '#ffffff' : '#131313',
        secondary: isDark ? '#b8b8bd' : '#6d6d6d',
        disabled: isDark ? '#6e6e73' : '#b5b5b5',
      },
      divider: isDark ? '#3a3a3e' : '#eceae6',
      action: {
        hover: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
        selected: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)',
        disabled: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.26)',
        disabledBackground: isDark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)',
      },
      success: { main: '#16a34a', light: '#dcfce7', contrastText: '#ffffff' },
      warning: { main: '#f59e0b', light: '#fef3c7', contrastText: '#ffffff' },
      error: { main: '#ef4444', light: '#fee2e2', contrastText: '#ffffff' },
      info: { main: '#3b82f6', light: '#dbeafe', contrastText: '#ffffff' },
    },
    typography: {
      fontFamily: 'Inter, Roboto, system-ui, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05 },
      h2: { fontWeight: 750, letterSpacing: '-0.025em', lineHeight: 1.1 },
      h3: { fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.2 },
      h4: { fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.25 },
      h5: { fontWeight: 650, letterSpacing: '-0.005em', lineHeight: 1.3 },
      h6: { fontWeight: 650, lineHeight: 1.4 },
      subtitle1: { fontWeight: 600, lineHeight: 1.5 },
      subtitle2: { fontWeight: 600, lineHeight: 1.5 },
      body1: { fontSize: '0.95rem', lineHeight: 1.65 },
      body2: { fontSize: '0.875rem', lineHeight: 1.6 },
      caption: { fontSize: '0.78rem', lineHeight: 1.5, letterSpacing: '0.01em' },
      button: { textTransform: 'none', fontWeight: 650, letterSpacing: '0.01em' },
    },
    shape: {
      borderRadius: 14,
    },
    spacing: 8,
    breakpoints: {
      values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontSize: '15px',
            backgroundColor: isDark ? '#000000' : '#f7f5f2',
            WebkitFontSmoothing: 'antialiased',
            textRendering: 'optimizeLegibility',
            '@media (max-width:600px)': { fontSize: '14px' },
          },
          '*::-webkit-scrollbar': { width: 10, height: 10 },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: isDark ? '#4a4a4f' : '#d6d3d0',
            borderRadius: 999,
          },
          '*::-webkit-scrollbar-track': { backgroundColor: 'transparent' },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            padding: '10px 22px',
            boxShadow: 'none',
            transition: 'all 0.18s ease',
            '&:hover': { boxShadow: 'none', transform: 'translateY(-1px)' },
            '&:active': { transform: 'translateY(0px)' },
          },
          containedPrimary: {
            boxShadow: 'none',
            '&:hover': { boxShadow: isDark ? '0 8px 22px rgba(255,255,255,0.22)' : '0 8px 22px rgba(15,15,15,0.18)' },
          },
          containedSecondary: {
            boxShadow: 'none',
            '&:hover': { boxShadow: '0 8px 22px rgba(255,62,108,0.35)' },
          },
          outlined: {
            borderWidth: 1.5,
            borderColor: isDark ? '#4a4a4f' : undefined,
            '&:hover': { borderWidth: 1.5 },
          },
          sizeSmall: { padding: '7px 16px', fontSize: '0.85rem' },
          sizeLarge: { padding: '13px 30px', fontSize: '1rem' },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: 'all 0.15s ease',
            '&:hover': { transform: 'translateY(-1px)' },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 999, fontWeight: 600, height: 34 },
          outlined: { borderWidth: 1.5, borderColor: isDark ? '#4a4a4f' : undefined },
          filled: { boxShadow: 'none' },
        },
      },
      MuiTextField: {
        defaultProps: { size: 'small', fullWidth: true },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              backgroundColor: isDark ? '#1c1c1f' : '#ffffff',
              transition: 'all 0.15s ease',
              '& .MuiOutlinedInput-notchedOutline': { borderColor: isDark ? '#3a3a3e' : '#e5e2de' },
              '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: isDark ? '#5a5a60' : '#d6d3d0' },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 1.5, borderColor: isDark ? '#ffffff' : undefined },
            },
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          root: { borderRadius: 12 },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 16,
            marginTop: 8,
            boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.75)' : '0 16px 40px rgba(0,0,0,0.1)',
            border: `1px solid ${isDark ? '#3a3a3e' : '#eceae6'}`,
            backgroundColor: isDark ? '#1c1c1f' : '#ffffff',
          },
          list: { padding: 6 },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: { borderRadius: 10, margin: '2px 0', fontWeight: 500 },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 18,
            boxShadow: isDark ? '0 1px 2px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.5)' : '0 1px 2px rgba(0,0,0,0.04), 0 10px 30px rgba(0,0,0,0.05)',
            border: isDark ? '1px solid #3a3a3e' : '1px solid #eceae6',
            backgroundColor: isDark ? '#1c1c1f' : '#ffffff',
            overflow: 'hidden',
            transition: 'all 0.2s ease',
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: { padding: 20, '&:last-child': { paddingBottom: 20 } },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundColor: isDark ? '#1c1c1f' : '#ffffff',
            border: isDark ? '1px solid #3a3a3e' : undefined,
            boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.45)' : undefined,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: 'none',
            borderBottom: `1px solid ${isDark ? '#3a3a3e' : '#eceae6'}`,
            backgroundColor: isDark ? 'rgba(0,0,0,0.88)' : 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            color: isDark ? '#ffffff' : '#131313',
          },
        },
      },
      MuiToolbar: {
        styleOverrides: {
          root: { minHeight: 68 },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRadius: 0,
            backgroundColor: isDark ? '#141416' : '#ffffff',
            borderRight: `1px solid ${isDark ? '#3a3a3e' : '#eceae6'}`,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 22,
            boxShadow: isDark ? '0 24px 60px rgba(0,0,0,0.75)' : '0 24px 60px rgba(0,0,0,0.15)',
            backgroundColor: isDark ? '#1c1c1f' : '#ffffff',
            border: isDark ? '1px solid #3a3a3e' : undefined,
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            '& .MuiTableCell-head': {
              fontWeight: 700,
              backgroundColor: isDark ? '#26262a' : '#f7f5f2',
              borderBottom: `1px solid ${isDark ? '#3a3a3e' : '#eceae6'}`,
              color: isDark ? '#ffffff' : undefined,
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: { borderBottom: `1px solid ${isDark ? '#3a3a3e' : '#eceae6'}`, padding: '14px 16px' },
        },
      },
      MuiPaginationItem: {
        styleOverrides: {
          root: { borderRadius: 10, fontWeight: 600 },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: { borderRadius: 12, backgroundColor: isDark ? '#2c2c30' : '#e9e7e3' },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: { borderColor: isDark ? '#3a3a3e' : '#eceae6' },
        },
      },
      MuiContainer: {
        defaultProps: { maxWidth: 'lg' },
      },
    },
  })

  const theme = responsiveFontSizes(layout)

  return (
    <ThemePrefContext.Provider value={{ toggleMode, mode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemePrefContext.Provider>
  )
}