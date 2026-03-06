import { create } from 'zustand';

interface StoreState {
    cartCount: number;
    isDarkMode: boolean;
    addToCart: () => void;
    toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
    cartCount: 0,
    isDarkMode: false,
    addToCart: () => set((state) => ({ cartCount: state.cartCount + 1 })),
    toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
