import { create } from 'zustand'
import { AssetData } from '../_interfaces/data'

interface AssetModalState {
    open: boolean
    data: AssetData | null
    openModal: (data: AssetData) => void
    getData: () => AssetData | null
    closeModal: () => void
    isOpen: () => boolean
}

export const useAssetModalStore = create<AssetModalState>((set, get) => ({
    open: false,
    data: null,
    openModal: (data: AssetData) => set({ open: true, data }),
    getData: () => get().data,
    closeModal: () => set({ open: false, data: null }),
    isOpen: () => get().open === true,
}))