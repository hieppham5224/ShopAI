import { create } from 'zustand';
import { Product } from '../types/product';

export interface CartItem {
    id: string; // Typically productId + variant
    product: Product;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
}

interface StoreState {
    cart: CartItem[];
    isDarkMode: boolean;
    addToCart: (product: Product, quantity: number, size: string, color: string) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
    cart: [],
    isDarkMode: false,
    addToCart: (product, quantity, size, color) => set((state) => {
        const itemId = `${product.id}-${size}-${color}`;
        const existingItem = state.cart.find(item => item.id === itemId);

        if (existingItem) {
            return {
                cart: state.cart.map(item =>
                    item.id === itemId
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                )
            };
        }

        return {
            cart: [...state.cart, { id: itemId, product, quantity, selectedSize: size, selectedColor: color }]
        };
    }),
    removeFromCart: (itemId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== itemId)
    })),
    updateQuantity: (itemId, quantity) => set((state) => ({
        cart: state.cart.map(item =>
            item.id === itemId ? { ...item, quantity } : item
        )
    })),
    clearCart: () => set({ cart: [] }),
    toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
