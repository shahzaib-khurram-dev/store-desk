import { create } from 'zustand'

export const useToastStore = create((set) => ({
    toasts: [],
    showToast: (message, severity = 'info', options) => {
        const id = crypto.randomUUID()
        const duration = options?.duration ?? 4000
        set((state) => ({
            toasts: [...state.toasts, { id, message, severity, actionLabel: options?.actionLabel, onAction: options?.onAction, duration }]
        }))
        setTimeout(() => {
            set((state) => ({
                toasts: state.toasts.filter((t) => t.id !== id)
            }))
        }, duration)
        return id
    },
    removeToast: (id) => {
        set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id)
        }))
    }
}))