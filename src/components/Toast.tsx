import { Alert, Box, Slide, Button } from '@mui/material'
import { useToastStore } from '../store/toastStore'

export default function Toaster() {
    const toasts = useToastStore((s) => s.toasts)
    const removeToast = useToastStore((s) => s.removeToast)

    return (
        <Box sx={{ position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center', width: 'min(420px, calc(100vw - 32px))', pointerEvents: 'none' }}>
            {toasts.map((toast) => (
                <Slide key={toast.id} direction="down" in mountOnEnter unmountOnExit>
                    <Alert
                        severity={toast.severity}
                        variant="filled"
                        onClose={() => removeToast(toast.id)}
                        action={
                            toast.actionLabel ? (
                                <Button
                                    color="inherit"
                                    size="small"
                                    sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}
                                    onClick={() => {
                                        toast.onAction?.()
                                        removeToast(toast.id)
                                    }}
                                >
                                    {toast.actionLabel}
                                </Button>
                            ) : undefined
                        }
                        sx={{ width: '100%', pointerEvents: 'auto', boxShadow: 4, borderRadius: 2, alignItems: 'center' }}
                    >
                        {toast.message}
                    </Alert>
                </Slide>
            ))}
        </Box>
    )
}