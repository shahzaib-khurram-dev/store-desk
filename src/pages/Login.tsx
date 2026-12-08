import { Box, Button, Checkbox, Container, FormControlLabel, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material"
import { useState } from "react";
import { loginUser } from "../api/auth";
import { useNavigate } from "react-router";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault()
        const fd = Object.fromEntries(new FormData(e.target))
        if (!fd.username.trim() || !fd.password.trim()) {
            setError("Username and Password can't be empty")
            return
        }

        try {
            await loginUser(fd.username, fd.password)
            navigate('/', { replace: true })
        } catch (e: any) {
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
                    <FormControlLabel control={<Checkbox name="rememberMe" />}
                        label={<Typography variant="body2">Remember me</Typography>} />
                    <Button type="submit" variant="contained" fullWidth size="large" disabled={false}>
                        Sign In
                    </Button>
                </form>
            </Paper>
        </Box>
    </Container>
}