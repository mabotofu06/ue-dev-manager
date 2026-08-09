import { create } from 'zustand'

interface TicketListModalState {
    open: boolean
    openModal: () => void
    closeModal: () => void
    isOpen: () => boolean
}
    
export const useTicketListModalStore = create<TicketListModalState>((set, get) => ({
    open: false,
    openModal: () => set({ open: true }),
    closeModal: () => set({ open: false }),
    isOpen: () => get().open === true,
}))