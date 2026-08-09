import { create } from 'zustand'
import { AssetData } from '../_interfaces/data'

interface ModalState {
    modal: boolean
    openModal: () => void
    closeModal: () => void
    isOpen: () => boolean
}

export const useModalStore = create<ModalState>((set, get) => ({
    modal: false,
    openModal: () => set({ modal: true }),
    closeModal: () => set({ modal: false }),
    isOpen: () => get().modal === true,
}))