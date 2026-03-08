import { create } from 'zustand';
import { Product } from '../types/product';

export interface CartItem {
    id: string; // Typically productId + variant
    product: Product;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
}

export interface Order {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    status: 'PENDING' | 'SHIPPING' | 'DELIVERED' | 'CANCELLED';
    shippingAddress: string;
    paymentMethod: string;
}

interface StoreState {
    cart: CartItem[];
    orders: Order[];
    isDarkMode: boolean;
    addToCart: (product: Product, quantity: number, size: string, color: string) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    addOrder: (order: Order) => void;
    toggleTheme: () => void;
}

export const useStore = create<StoreState>((set) => ({
    cart: [],
    orders: [],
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
    addOrder: (order) => set((state) => ({
        orders: [order, ...state.orders],
        cart: [] // Clear cart automatically when order is placed
    })),
    toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));
