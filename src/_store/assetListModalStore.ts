import { create } from 'zustand'

interface AssetListModalState {
    open: boolean
    assetIds: string[]
    openModal: (assetIds: string[]) => void
    closeModal: () => void
    isOpen: () => boolean
}

export const useAssetListModalStore = create<AssetListModalState>((set, get) => ({
    open: false,
    assetIds: [],
    openModal: (assetIds: string[]) => set({ open: true, assetIds }),
    closeModal: () => set({ open: false, assetIds: []}),
    isOpen: () => get().open === true,
}))