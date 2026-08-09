import { create } from 'zustand'

interface LoadingModalState {
    open: boolean
    setLoading: (loading: boolean) => void
    isLoading: () => boolean
}
    
export const useLoadingModalStore = create<LoadingModalState>((set, get) => ({
    open: false,
    setLoading: (loading) => set({ open: loading }),
    isLoading: () => get().open === true,
}))