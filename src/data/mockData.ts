// src/data/mockData.ts
import { Product } from '../types/product';

export const MOCK_PRODUCT: Product = {
  id: '1',
  name: 'Premium Leather Jacket',
  price: 1299000,
  originalPrice: 1599000,
  rating: 4.5,
  description: 'Áo khoác da cao cấp với thiết kế hiện đại, phù hợp cho cả đi làm và đi chơi. Chất liệu da tổng hợp bền bỉ, chống nước nhẹ và giữ ấm tốt.',
  images: [
    // Ảnh 1: Áo khoác da đen (Góc chính diện)
    'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',

    // Ảnh 2: Người mẫu mặc (Góc nghiêng)
    'https://images.unsplash.com/photo-1520975954732-35dd22299614?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',

    // Ảnh 3: Cận cảnh chất liệu (Chi tiết)
    'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  ],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['#000000', '#8B4513', '#191970'], // Black, SaddleBrown, MidnightBlue
  outOfStockSizes: ['XL'],
  outOfStockColors: ['#191970'],
  specifications: [
    { label: 'Brand', value: 'Levi\'s' },
    { label: 'Material', value: 'Premium Leather' },
    { label: 'Style', value: 'Casual, Party' },
    { label: 'Care', value: 'Dry Clean Only' }
  ],
  tags: ['New Arrival', 'Bestseller', 'Winter'],
  reviews: [
    {
      id: 'r1',
      userName: 'Trần Văn B',
      avatar: 'https://i.pravatar.cc/150?img=11',
      rating: 5,
      comment: 'Sản phẩm tuyệt vời, giao hàng nhanh!',
      date: '2023-10-20',
    },
    {
      id: 'r2',
      userName: 'Lê Thị C',
      avatar: 'https://i.pravatar.cc/150?img=5',
      rating: 4,
      comment: 'Chất lượng ổn trong tầm giá.',
      date: '2023-10-18',
    },
  ],
};

export const RELATED_PRODUCTS: Product[] = [
  { ...MOCK_PRODUCT, id: '2', name: 'Jean Jacket', price: 899000, images: ['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=400&q=80'] },
  { ...MOCK_PRODUCT, id: '3', name: 'Bomber Jacket', price: 950000, images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80'] },
];