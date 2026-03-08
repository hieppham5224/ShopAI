import React, { useState } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
    Image, SafeAreaView, Alert
} from 'react-native';
import { useStore, CartItem } from '../store/useStore';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const CartScreen = ({ navigation }: any) => {
    const { cart, removeFromCart, updateQuantity, clearCart, theme, t } = useStore();
    const [promoCode, setPromoCode] = useState('');

    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 30000 : 0;
    const total = subtotal + shipping;

    const handleCheckout = () => {
        if (cart.length === 0) {
            Alert.alert('Lỗi', 'Giỏ hàng trống!');
            return;
        }
        navigation.navigate('Checkout');
    };

    const renderItem = ({ item }: { item: CartItem }) => (
        <View style={[styles.cartItem, { backgroundColor: theme.card }]}>
            <Image source={{ uri: item.product.images[0] }} style={[styles.itemImage, { backgroundColor: theme.background }]} />
            <View style={styles.itemDetails}>
                <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>{item.product.name}</Text>
                <Text style={[styles.itemVariant, { color: theme.textSecondary }]}>Phân loại: {item.selectedColor}, Size {item.selectedSize}</Text>
                <Text style={[styles.itemPrice, { color: theme.error }]}>{item.product.price.toLocaleString('vi-VN')}₫</Text>

                <View style={styles.actionRow}>
                    <View style={[styles.quantityControl, { borderColor: theme.border }]}>
                        <TouchableOpacity
                            style={[styles.qtBtn, { backgroundColor: theme.background }]}
                            onPress={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                        >
                            <Text style={[styles.qtText, { color: theme.text }]}>-</Text>
                        </TouchableOpacity>
                        <Text style={[styles.qtValue, { color: theme.text }]}>{item.quantity}</Text>
                        <TouchableOpacity
                            style={[styles.qtBtn, { backgroundColor: theme.background }]}
                            onPress={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                            <Text style={[styles.qtText, { color: theme.text }]}>+</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                        <Text style={[styles.removeText, { color: theme.error }]}>Xóa</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>{t('cart')} ({cart.length})</Text>
                {cart.length > 0 && (
                    <TouchableOpacity onPress={() => Alert.alert('Xóa rổ hàng', 'Bạn có chắc chắn?', [{ text: 'Hủy' }, { text: 'Xóa', onPress: clearCart }])}>
                        <Text style={[styles.clearText, { color: theme.error }]}>Xóa tất cả</Text>
                    </TouchableOpacity>
                )}
            </View>

            {cart.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyIcon}>🛒</Text>
                    <Text style={[styles.emptyText, { color: theme.textSecondary }]}>Giỏ hàng của bạn đang trống</Text>
                    <Button title="Tiếp tục mua sắm" onPress={() => navigation.navigate('Home')} style={{ marginTop: 20 }} />
                </View>
            ) : (
                <FlatList
                    data={cart}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListFooterComponent={
                        <View style={styles.footerSection}>
                            <View style={styles.promoSection}>
                                <Input
                                    placeholder="Nhập mã giảm giá"
                                    value={promoCode}
                                    onChangeText={setPromoCode}
                                    rightIcon={<Text style={{ color: theme.primary, fontWeight: 'bold' }}>ÁP DỤNG</Text>}
                                    onRightIconPress={() => Alert.alert('Thông báo', 'Mã không hợp lệ')}
                                    style={{ height: 44, backgroundColor: theme.card, color: theme.text, borderColor: theme.border }}
                                />
                            </View>

                            <View style={[styles.summarySection, { backgroundColor: theme.card }]}>
                                <View style={styles.summaryRow}>
                                    <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Tạm tính</Text>
                                    <Text style={[styles.summaryValue, { color: theme.text }]}>{subtotal.toLocaleString('vi-VN')}₫</Text>
                                </View>
                                <View style={styles.summaryRow}>
                                    <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Phí vận chuyển</Text>
                                    <Text style={[styles.summaryValue, { color: theme.text }]}>{shipping.toLocaleString('vi-VN')}₫</Text>
                                </View>
                                <View style={[styles.summaryRow, styles.totalRow, { borderTopColor: theme.border }]}>
                                    <Text style={[styles.totalLabel, { color: theme.text }]}>Tổng cộng</Text>
                                    <Text style={[styles.totalValue, { color: theme.error }]}>{total.toLocaleString('vi-VN')}₫</Text>
                                </View>
                            </View>
                        </View>
                    }
                />
            )}

            {cart.length > 0 && (
                <View style={[styles.bottomBar, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
                    <Button title={`${t('checkout')} • ${total.toLocaleString('vi-VN')}₫`} onPress={handleCheckout} size="large" />
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 16, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontWeight: 'bold' },
    clearText: { fontSize: 14 },

    listContent: { padding: 16, paddingBottom: 100 },
    cartItem: { flexDirection: 'row', borderRadius: 12, padding: 12, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
    itemImage: { width: 80, height: 80, borderRadius: 8, marginRight: 12 },
    itemDetails: { flex: 1, justifyContent: 'space-between' },
    itemName: { fontSize: 14, fontWeight: '500', marginBottom: 4 },
    itemVariant: { fontSize: 12, marginBottom: 4 },
    itemPrice: { fontSize: 16, fontWeight: 'bold' },

    actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    quantityControl: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 6 },
    qtBtn: { width: 28, height: 28, justifyContent: 'center', alignItems: 'center' },
    qtText: { fontSize: 18 },
    qtValue: { width: 30, textAlign: 'center', fontSize: 14, fontWeight: '500' },
    removeBtn: { padding: 5 },
    removeText: { fontSize: 13, fontWeight: '500' },

    footerSection: { marginTop: 10 },
    promoSection: { marginBottom: 20 },
    summarySection: { borderRadius: 12, padding: 16 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    summaryLabel: { fontSize: 14 },
    summaryValue: { fontSize: 14, fontWeight: '500' },
    totalRow: { borderTopWidth: 1, paddingTop: 12, marginTop: 4, marginBottom: 0 },
    totalLabel: { fontSize: 16, fontWeight: 'bold' },
    totalValue: { fontSize: 20, fontWeight: 'bold' },

    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    emptyIcon: { fontSize: 60, marginBottom: 20 },
    emptyText: { fontSize: 16 },

    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, borderTopWidth: 1 }
});

export default CartScreen;
