import React, { useState } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
    Image, SafeAreaView, Alert
} from 'react-native';
import { useStore, CartItem } from '../store/useStore';
import { Colors } from '../constants/colors';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const CartScreen = ({ navigation }: any) => {
    const { cart, removeFromCart, updateQuantity, clearCart } = useStore();
    const [promoCode, setPromoCode] = useState('');

    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 30000 : 0;
    const total = subtotal + shipping;

    const handleCheckout = () => {
        if (cart.length === 0) {
            Alert.alert('Lỗi', 'Giỏ hàng trống!');
            return;
        }
        // Navigate to checkout or simulate
        Alert.alert('Thành công', 'Đang chuyển đến trang thanh toán...');
    };

    const renderItem = ({ item }: { item: CartItem }) => (
        <View style={styles.cartItem}>
            <Image source={{ uri: item.product.images[0] }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
                <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
                <Text style={styles.itemVariant}>Phân loại: {item.selectedColor}, Size {item.selectedSize}</Text>
                <Text style={styles.itemPrice}>{item.product.price.toLocaleString('vi-VN')}₫</Text>

                <View style={styles.actionRow}>
                    <View style={styles.quantityControl}>
                        <TouchableOpacity
                            style={styles.qtBtn}
                            onPress={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                        >
                            <Text style={styles.qtText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtValue}>{item.quantity}</Text>
                        <TouchableOpacity
                            style={styles.qtBtn}
                            onPress={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                            <Text style={styles.qtText}>+</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeBtn}>
                        <Text style={styles.removeText}>Xóa</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Giỏ Hàng ({cart.length})</Text>
                {cart.length > 0 && (
                    <TouchableOpacity onPress={() => Alert.alert('Xóa rổ hàng', 'Bạn có chắc chắn?', [{ text: 'Hủy' }, { text: 'Xóa', onPress: clearCart }])}>
                        <Text style={styles.clearText}>Xóa tất cả</Text>
                    </TouchableOpacity>
                )}
            </View>

            {cart.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyIcon}>🛒</Text>
                    <Text style={styles.emptyText}>Giỏ hàng của bạn đang trống</Text>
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
                                    rightIcon={<Text style={{ color: Colors.primary, fontWeight: 'bold' }}>ÁP DỤNG</Text>}
                                    onRightIconPress={() => Alert.alert('Thông báo', 'Mã không hợp lệ')}
                                    style={{ height: 44 }}
                                />
                            </View>

                            <View style={styles.summarySection}>
                                <View style={styles.summaryRow}>
                                    <Text style={styles.summaryLabel}>Tạm tính</Text>
                                    <Text style={styles.summaryValue}>{subtotal.toLocaleString('vi-VN')}₫</Text>
                                </View>
                                <View style={styles.summaryRow}>
                                    <Text style={styles.summaryLabel}>Phí vận chuyển</Text>
                                    <Text style={styles.summaryValue}>{shipping.toLocaleString('vi-VN')}₫</Text>
                                </View>
                                <View style={[styles.summaryRow, styles.totalRow]}>
                                    <Text style={styles.totalLabel}>Tổng cộng</Text>
                                    <Text style={styles.totalValue}>{total.toLocaleString('vi-VN')}₫</Text>
                                </View>
                            </View>
                        </View>
                    }
                />
            )}

            {cart.length > 0 && (
                <View style={styles.bottomBar}>
                    <Button title={`Thanh toán • ${total.toLocaleString('vi-VN')}₫`} onPress={handleCheckout} size="large" />
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5' },
    header: { padding: 16, backgroundColor: Colors.white, borderBottomWidth: 1, borderColor: '#EEE', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
    clearText: { color: Colors.error, fontSize: 14 },

    listContent: { padding: 16, paddingBottom: 100 },
    cartItem: { flexDirection: 'row', backgroundColor: Colors.white, borderRadius: 12, padding: 12, marginBottom: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
    itemImage: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#EEE', marginRight: 12 },
    itemDetails: { flex: 1, justifyContent: 'space-between' },
    itemName: { fontSize: 14, fontWeight: '500', color: Colors.text, marginBottom: 4 },
    itemVariant: { fontSize: 12, color: Colors.textSecondary, marginBottom: 4 },
    itemPrice: { fontSize: 16, fontWeight: 'bold', color: Colors.error },

    actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
    quantityControl: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#EEE', borderRadius: 6 },
    qtBtn: { width: 28, height: 28, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAFA' },
    qtText: { fontSize: 18, color: Colors.text },
    qtValue: { width: 30, textAlign: 'center', fontSize: 14, fontWeight: '500' },
    removeBtn: { padding: 5 },
    removeText: { color: Colors.error, fontSize: 13, fontWeight: '500' },

    footerSection: { marginTop: 10 },
    promoSection: { marginBottom: 20 },
    summarySection: { backgroundColor: Colors.white, borderRadius: 12, padding: 16 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
    summaryLabel: { color: Colors.textSecondary, fontSize: 14 },
    summaryValue: { color: Colors.text, fontSize: 14, fontWeight: '500' },
    totalRow: { borderTopWidth: 1, borderColor: '#EEE', paddingTop: 12, marginTop: 4, marginBottom: 0 },
    totalLabel: { color: Colors.text, fontSize: 16, fontWeight: 'bold' },
    totalValue: { color: Colors.error, fontSize: 20, fontWeight: 'bold' },

    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    emptyIcon: { fontSize: 60, marginBottom: 20 },
    emptyText: { fontSize: 16, color: Colors.textSecondary },

    bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: Colors.white, borderTopWidth: 1, borderColor: '#EEE' }
});

export default CartScreen;
