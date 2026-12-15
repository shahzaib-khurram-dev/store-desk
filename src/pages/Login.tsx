import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Visibility, VisibilityOff } from "@mui/icons-material"
import { useState } from "react";
import { loginUser } from "../api/auth";
import { useLocation, useNavigate } from "react-router";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const location = useLocation()
    const backTo = location.state?.from || '/'

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault()
        const fd = Object.fromEntries(new FormData(e.target))
        if (!fd.username.trim() || !fd.password.trim()) {
            setError("Username and Password can't be empty")
            return
        }

        try {
            const res = await loginUser(fd.username, fd.password)
            console.log(res)
            if (res.role === 'admin' && backTo === '/') {
                navigate('/admin', { replace: true })
                return
            }
            if (res.role === 'user' && !backTo.includes('admin')) {
                navigate(backTo, { replace: true })
                return
            }
            else {
                navigate('/', { replace: true })
                return
            }
        } catch (e: any) {
            console.log(e)
            setError(e.message)
        }
    }

    return <Container maxWidth="xs">
        <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }} >
            <Paper sx={{ p: 4, width: '100%' }}>
                <Box sx={{ fontSize: 48, color: 'primary.main', mb: 3 }}>
                    <Typography variant="h5">Store Desk</Typography>
                    <Typography variant="body2">Sign In to Your Account</Typography>
                    <Typography variant="body2" sx={{ display: `${error.length ? 'block' : 'none'}`, color: 'red', textAlign: 'center', mt: 2 }}>{error}</Typography>
                </Box>
                <form onSubmit={handleSubmit} method="post" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <TextField
                        label="Username"
                        fullWidth
                        required
                        onChange={() => setError('')}
                        name="username"
                        autoFocus
                        placeholder="Enter Username..."
                    />
                    <TextField
                        label="Password"
                        fullWidth
                        type={showPassword ? 'text' : 'password'}
                        onChange={() => setError('')}
                        required
                        name="password"
                        placeholder="Enter Password..."
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton edge="end" onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <Visibility /> : <VisibilityOff />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    />
                    <Button type="submit" variant="contained" fullWidth size="large" disabled={false}>
                        Sign In
                    </Button>
                </form>
            </Paper>
        </Box>
    </Container>
}