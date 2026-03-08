import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView, ScrollView, View, StyleSheet, Text,
  TouchableOpacity, Share, Alert, ActivityIndicator,
  Platform, KeyboardAvoidingView, StatusBar, Animated, Pressable, Image
} from 'react-native';
import { MOCK_PRODUCT, RELATED_PRODUCTS } from '../data/mockData';
import { useStore } from '../store/useStore';

// Components
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import VariantSelector from '../components/product/VariantSelector';
import AddToCartModal from '../components/product/AddToCartModal';
import Skeleton from '../components/common/Skeleton';

const ProductDetailScreen = () => {
  const addToCartAction = useStore(state => state.addToCart);
  const { theme, t } = useStore();

  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  // Interaction States
  const [isFavorite, setIsFavorite] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  // Variant States
  const [selectedSize, setSelectedSize] = useState(MOCK_PRODUCT.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(MOCK_PRODUCT.colors[0]);
  const [quantity, setQuantity] = useState(1);

  // Animations
  const favScale = useRef(new Animated.Value(1)).current;
  const cartScale = useRef(new Animated.Value(1)).current;

  const fetchProduct = () => {
    setLoading(true);
    setError(false);
    // Simulate API call
    setTimeout(() => {
      // Simulate randomly network error
      // if (Math.random() < 0.2) setError(true);
      // else
      setLoading(false);
    }, 1500);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this ${MOCK_PRODUCT.name} I found!`,
      });
    } catch (err) {
      Alert.alert('Error', 'Cannot share right now');
    }
  };

  const toggleFavorite = () => {
    const newState = !isFavorite;
    setIsFavorite(newState);

    // Heartbeat Animation
    Animated.sequence([
      Animated.timing(favScale, { toValue: 1.3, duration: 150, useNativeDriver: true }),
      Animated.timing(favScale, { toValue: 0.9, duration: 100, useNativeDriver: true }),
      Animated.timing(favScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handleAddToCartConfirm = () => {
    setModalVisible(false);
    setAddingToCart(true);
    // Simulate add to cart request processing
    setTimeout(() => {
      addToCartAction(MOCK_PRODUCT, quantity, selectedSize, selectedColor);
      setAddingToCart(false);
      Alert.alert('Thành công', 'Đã thêm sản phẩm vào giỏ hàng!');
    }, 800);
  };

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.error }]}>Đã có lỗi xảy ra khi tải dữ liệu!</Text>
        <TouchableOpacity style={[styles.retryButton, { backgroundColor: theme.primary }]} onPress={fetchProduct}>
          <Text style={styles.retryText}>Thử lại</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.background} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          {/* 1. Gallery Section */}
          {loading ? (
            <Skeleton width="100%" height={400} borderRadius={0} />
          ) : (
            <ProductGallery images={MOCK_PRODUCT.images} />
          )}

          {/* Actions: Share & Favorite */}
          <View style={[styles.actionRow, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
            <TouchableOpacity
              onPress={handleShare}
              style={[styles.iconButton, { backgroundColor: theme.background }]}
              accessibilityRole="button"
              accessibilityLabel="Chia sẻ sản phẩm"
            >
              <Text style={[styles.iconText, { color: theme.textSecondary }]}>↗ Chia sẻ</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={toggleFavorite}
              style={[styles.iconButton, { backgroundColor: theme.background }]}
              accessibilityRole="button"
              accessibilityLabel={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}
              accessibilityState={{ selected: isFavorite }}
            >
              <Animated.Text style={[styles.iconText, { color: theme.textSecondary }, isFavorite && [styles.favActive, { color: theme.error }], { transform: [{ scale: favScale }] }]}>
                {isFavorite ? '♥ Đã lưu' : '♡ Lưu'}
              </Animated.Text>
            </TouchableOpacity>
          </View>

          {/* 2. Product Info (Includes Skeletons inside) */}
          <ProductInfo product={loading ? undefined : MOCK_PRODUCT} loading={loading} />

          {/* 3. Inline Variant Selection (Quick view) */}
          {loading ? (
            <View style={[styles.section, { backgroundColor: theme.card }]}>
              <Skeleton width={120} height={20} style={{ marginVertical: 10 }} />
              <View style={{ flexDirection: 'row', gap: 10 }}><Skeleton width={40} height={40} borderRadius={20} /><Skeleton width={40} height={40} borderRadius={20} /></View>
              <Skeleton width={120} height={20} style={{ marginVertical: 10, marginTop: 20 }} />
              <View style={{ flexDirection: 'row', gap: 10 }}><Skeleton width={40} height={40} borderRadius={20} /><Skeleton width={40} height={40} borderRadius={20} /></View>
            </View>
          ) : (
            <VariantSelector
              sizes={MOCK_PRODUCT.sizes}
              colors={MOCK_PRODUCT.colors}
              outOfStockSizes={MOCK_PRODUCT.outOfStockSizes}
              outOfStockColors={MOCK_PRODUCT.outOfStockColors}
              selectedSize={selectedSize}
              selectedColor={selectedColor}
              quantity={quantity}
              onSizeChange={setSelectedSize}
              onColorChange={setSelectedColor}
              onQuantityChange={setQuantity}
            />
          )}

          {/* 5. Reviews Section */}
          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Đánh giá ({MOCK_PRODUCT.reviews?.length || 0})</Text>
            {loading ? (
              <View>
                <View style={[styles.reviewItem, { borderBottomColor: theme.border }]}><View style={{ flexDirection: 'row' }}><Skeleton width={40} height={40} borderRadius={20} /><View style={{ marginLeft: 10 }}><Skeleton width={100} height={15} style={{ marginBottom: 5 }} /><Skeleton width={50} height={12} /></View></View></View>
              </View>
            ) : MOCK_PRODUCT.reviews && MOCK_PRODUCT.reviews.length > 0 ? (
              <View>
                {MOCK_PRODUCT.reviews.map(r => (
                  <View key={r.id} style={[styles.reviewItem, { borderBottomColor: theme.border }]}>
                    <Image source={{ uri: r.avatar }} style={[styles.reviewAvatar, { backgroundColor: theme.background }]} />
                    <View style={styles.reviewContent}>
                      <View style={styles.reviewHeader}>
                        <Text style={[styles.reviewUser, { color: theme.text }]}>{r.userName}</Text>
                        <Text style={[styles.reviewDate, { color: theme.textSecondary }]}>{r.date}</Text>
                      </View>
                      <Text style={styles.reviewStars}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</Text>
                      <Text style={[styles.reviewText, { color: theme.textSecondary }]}>{r.comment}</Text>
                    </View>
                  </View>
                ))}
                <TouchableOpacity style={[styles.loadMoreBtn, { borderColor: theme.primary }]}>
                  <Text style={[styles.loadMoreText, { color: theme.primary }]}>Xem thêm đánh giá</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyStateText, { color: theme.textSecondary }]}>Chưa có đánh giá nào.</Text>
              </View>
            )}
          </View>

          {/* 6. Related Products */}
          <View style={[styles.section, { marginBottom: 20, backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Sản phẩm liên quan</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingBottom: 10 }}>
              {loading ? (
                Array(3).fill(0).map((_, i) => (
                  <View key={i} style={styles.relatedCard}>
                    <Skeleton width={120} height={120} borderRadius={8} style={{ marginBottom: 5 }} />
                    <Skeleton width={100} height={14} />
                  </View>
                ))
              ) : (
                RELATED_PRODUCTS.map(p => (
                  <TouchableOpacity key={p.id} style={styles.relatedCard}>
                    <Image source={{ uri: p.images[0] }} style={[styles.relatedImage, { backgroundColor: theme.background }]} />
                    <Text style={[styles.relatedName, { color: theme.text }]} numberOfLines={2}>{p.name}</Text>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
          </View>

        </ScrollView>

        {/* 4. Bottom Actions (Sticky) */}
        {!loading && !error && (
          <View style={[styles.bottomBar, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
            <Pressable
              style={({ pressed }) => [styles.addToCartBtn, { backgroundColor: theme.primary }, pressed && { opacity: 0.9 }]}
              onPressIn={() => Animated.spring(cartScale, { toValue: 0.95, useNativeDriver: true }).start()}
              onPressOut={() => Animated.spring(cartScale, { toValue: 1, friction: 3, useNativeDriver: true }).start()}
              onPress={() => addingToCart ? null : setModalVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Mở cửa sổ thêm vào giỏ hàng"
            >
              <Animated.View style={{ transform: [{ scale: cartScale }], opacity: addingToCart ? 0.7 : 1 }}>
                {addingToCart ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.btnText}>Thêm vào giỏ</Text>
                )}
              </Animated.View>
            </Pressable>
          </View>
        )}

        {/* 8. Bottom Sheet Modal */}
        {!loading && (
          <AddToCartModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            onConfirm={handleAddToCartConfirm}
            productName={MOCK_PRODUCT.name}
            sizes={MOCK_PRODUCT.sizes}
            colors={MOCK_PRODUCT.colors}
            outOfStockSizes={MOCK_PRODUCT.outOfStockSizes}
            outOfStockColors={MOCK_PRODUCT.outOfStockColors}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            quantity={quantity}
            setSize={setSelectedSize}
            setColor={setSelectedColor}
            setQty={setQuantity}
          />
        )}

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { fontSize: 16, marginBottom: 20, textAlign: 'center' },
  retryButton: { paddingHorizontal: 30, paddingVertical: 12, borderRadius: 8 },
  retryText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  scrollContent: { paddingBottom: 100 },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', padding: 12, borderBottomWidth: 1 },
  iconButton: { marginLeft: 15, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  iconText: { fontSize: 14, fontWeight: '500' },
  favActive: { fontWeight: 'bold' },
  section: { marginTop: 10, padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },

  // Reviews
  reviewItem: { flexDirection: 'row', marginBottom: 20, borderBottomWidth: 1, paddingBottom: 15 },
  reviewAvatar: { width: 44, height: 44, borderRadius: 22, marginRight: 15 },
  reviewContent: { flex: 1 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  reviewUser: { fontWeight: 'bold', fontSize: 15 },
  reviewDate: { fontSize: 12 },
  reviewStars: { color: '#FFD700', fontSize: 14, marginBottom: 5 },
  reviewText: { lineHeight: 20 },
  loadMoreBtn: { alignSelf: 'center', padding: 10, borderWidth: 1, borderRadius: 20, paddingHorizontal: 20, marginTop: 5 },
  loadMoreText: { fontWeight: 'bold' },
  emptyState: { padding: 20, alignItems: 'center' },
  emptyStateText: { fontStyle: 'italic' },

  // Related
  relatedCard: { marginRight: 15, width: 120 },
  relatedImage: { width: 120, height: 120, borderRadius: 8, marginBottom: 8 },
  relatedName: { fontSize: 14, fontWeight: '500' },

  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 15, borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 30 : 15
  },
  addToCartBtn: {
    padding: 16, borderRadius: 12, alignItems: 'center'
  },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default ProductDetailScreen;