export const CATEGORIES = [
    { id: '1', name: 'Tất cả', icon: '🌟', color: '#F5F5F5' },
    { id: '2', name: 'Áo', icon: '👕', color: '#E8F5E9' },
    { id: '3', name: 'Quần', icon: '👖', color: '#FFF3E0' },
    { id: '4', name: 'Giày dép', icon: '👟', color: '#E3F2FD' },
    { id: '5', name: 'Phụ kiện', icon: '⌚', color: '#FCE4EC' },
    { id: '6', name: 'Điện tử', icon: '📱', color: '#F3E5F5' },
];

export const BANNERS = [
    { id: '1', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800', title: 'Siêu Sale Mùa Hè' },
    { id: '2', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800', title: 'Hàng Mới Về' },
    { id: '3', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800', title: 'Điện Tử Giảm Giá' },
];

const MOCK_IMAGES = [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=400',
];

const generateProducts = (count: number) => {
    return Array.from({ length: count }, (_, i) => ({
        id: `prod_${i + 1}`,
        name: `Sản phẩm ${i + 1} - ${['Cao cấp', 'Thể thao', 'Basic', 'Vintage'][i % 4]}`,
        price: Math.floor(Math.random() * 500000) + 50000,
        originalPrice: Math.floor(Math.random() * 800000) + 100000,
        image: MOCK_IMAGES[i % MOCK_IMAGES.length],
        sold: Math.floor(Math.random() * 1000),
        rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
        category: CATEGORIES[(i % (CATEGORIES.length - 1)) + 1].name,
    }));
};

export const FLASH_SALE = generateProducts(10);
export const ALL_PRODUCTS = generateProducts(1000); // For list performance test

// Mock API for Pagination
export const fetchProductsAPI = async (page: number, limit: number = 20, filterCategory: string = 'Tất cả') => {
    return new Promise<{ data: any[], hasNextPage: boolean }>((resolve) => {
        setTimeout(() => {
            let filtered = ALL_PRODUCTS;
            if (filterCategory !== 'Tất cả') {
                filtered = ALL_PRODUCTS.filter(p => p.category === filterCategory);
            }
            const startIndex = (page - 1) * limit;
            const paginatedData = filtered.slice(startIndex, startIndex + limit);
            resolve({
                data: paginatedData,
                hasNextPage: startIndex + limit < filtered.length
            });
        }, 800); // fake network delay
    });
};
