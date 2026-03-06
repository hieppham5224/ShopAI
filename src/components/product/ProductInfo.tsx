import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Product } from '../../types/product';
import { Colors } from '../../constants/colors';
import Skeleton from '../common/Skeleton';

interface Props {
  product?: Product; // Make optional for loading
  loading?: boolean;
}

const ProductInfo = ({ product, loading = false }: Props) => {
  if (loading || !product) {
    return (
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Skeleton width={80} height={16} />
          <Skeleton width={60} height={16} />
        </View>
        <Skeleton width="80%" height={28} style={{ marginVertical: 10 }} />
        <Skeleton width={120} height={28} style={{ marginBottom: 15 }} />
        <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
        <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
        <Skeleton width="60%" height={16} style={{ marginBottom: 20 }} />
      </View>
    );
  }

  const renderStars = (rating: number) => {
    return (
      <View style={styles.ratingContainer}>
        <Text style={styles.star}>{'★'.repeat(Math.floor(rating))}</Text>
        <Text style={styles.ratingText}>({rating}/5)</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.category}>JACKETS</Text>
        {renderStars(product.rating)}
      </View>

      <Text style={styles.name}>{product.name}</Text>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} ₫
        </Text>
        {product.originalPrice && (
          <Text style={styles.originalPrice}>
            {product.originalPrice.toLocaleString('vi-VN')} ₫
          </Text>
        )}
      </View>

      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <View style={styles.tagsContainer}>
          {product.tags.map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Description */}
      <Text style={styles.descriptionHeader}>Mô tả sản phẩm</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Specifications */}
      {product.specifications && product.specifications.length > 0 && (
        <View style={styles.specsContainer}>
          <Text style={styles.descriptionHeader}>Thông số kỹ thuật</Text>
          {product.specifications.map((spec, index) => (
            <View key={index} style={styles.specRow}>
              <Text style={styles.specLabel}>{spec.label}</Text>
              <Text style={styles.specValue}>{spec.value}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: Colors.white },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { color: Colors.textSecondary, fontSize: 12, fontWeight: 'bold' },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  star: { color: '#FFD700', fontSize: 16 },
  ratingText: { marginLeft: 5, color: Colors.textSecondary, fontSize: 12 },
  name: { fontSize: 24, fontWeight: 'bold', color: Colors.text, marginVertical: 10 },
  priceContainer: { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 15 },
  price: { fontSize: 22, color: Colors.primary, fontWeight: 'bold' },
  originalPrice: { fontSize: 16, color: Colors.textSecondary, textDecorationLine: 'line-through', marginLeft: 10, paddingBottom: 2 },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 },
  tag: { backgroundColor: '#F0F0F0', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginRight: 8, marginBottom: 8 },
  tagText: { color: Colors.textSecondary, fontSize: 12 },
  descriptionHeader: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 8, marginTop: 10 },
  description: { fontSize: 15, color: Colors.textSecondary, lineHeight: 22 },
  specsContainer: { marginTop: 15, borderTopWidth: 1, borderTopColor: '#EEEEEE', paddingTop: 15 },
  specRow: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#FAFAFA' },
  specLabel: { flex: 1, color: Colors.textSecondary, fontSize: 14 },
  specValue: { flex: 2, color: Colors.text, fontSize: 14, fontWeight: '500' },
});

export default ProductInfo;