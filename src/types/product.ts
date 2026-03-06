// src/types/product.ts
export interface Review {
  id: string;
  userName: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number; // Giá gốc (nếu có giảm giá)
  rating: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  outOfStockSizes?: string[]; // Kích cỡ hết hàng
  outOfStockColors?: string[]; // Màu hết hàng
  reviews: Review[];
  specifications?: { label: string; value: string }[];
  tags?: string[];
}