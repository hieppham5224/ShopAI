import { create } from 'zustand';
import { Product } from '../types/product';
import { LightTheme, DarkTheme } from '../constants/colors';

// Simple i18n Dictionary
const translations = {
    vi: {
        home: 'Trang chủ',
        search: 'Tìm kiếm',
        cart: 'Giỏ hàng',
        profile: 'Tài khoản',
        categories: 'Danh Mục',
        flashSale: '⚡ FLASH SALE',
        suggested: 'Gợi ý cho bạn',
        language: 'Ngôn ngữ',
        darkMode: 'Giao diện tối',
        settings: 'Cài đặt',
        checkout: 'Thanh toán',
        orderHistory: 'Lịch sử mua hàng',
        favorites: 'Đã thích'
    },
    en: {
        home: 'Home',
        search: 'Search',
        cart: 'Cart',
        profile: 'Profile',
        categories: 'Categories',
        flashSale: '⚡ FLASH SALE',
        suggested: 'Suggested for you',
        language: 'Language',
        darkMode: 'Dark Mode',
        settings: 'Settings',
        checkout: 'Checkout',
        orderHistory: 'Order History',
        favorites: 'Favorites'
    }
};

type Language = 'vi' | 'en';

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
    theme: typeof LightTheme;
    language: Language;

    addToCart: (product: Product, quantity: number, size: string, color: string) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    addOrder: (order: Order) => void;

    toggleTheme: () => void;
    setLanguage: (lang: Language) => void;
    t: (key: keyof typeof translations.vi) => string;
}

export const useStore = create<StoreState>((set, get) => ({
    cart: [],
    orders: [],
    isDarkMode: false,
    theme: LightTheme,
    language: 'vi',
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
    toggleTheme: () => set((state) => {
        const newIsDark = !state.isDarkMode;
        return {
            isDarkMode: newIsDark,
            theme: newIsDark ? DarkTheme : LightTheme
        };
    }),
    setLanguage: (lang) => set({ language: lang }),
    t: (key) => {
        const lang = get().language;
        return translations[lang][key] || key;
    }
}));
