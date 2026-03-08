import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useStore, Order } from '../store/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const PAYMENT_METHODS = [
    { id: 'cod', name: 'Thanh toán khi nhận hàng (COD)', icon: '💵' },
    { id: 'card', name: 'Thẻ Tín dụng / Ghi nợ', icon: '💳' },
    { id: 'wallet', name: 'Ví điện tử', icon: '📱' },
];

const CheckoutScreen = ({ navigation }: any) => {
    const { cart, addOrder, theme, t } = useStore();

    const [address, setAddress] = useState('123 Đường Điện Biên Phủ, Quận Bình Thạnh, TP.HCM');
    const [phone, setPhone] = useState('0901234567');
    const [selectedPayment, setSelectedPayment] = useState('cod');

    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 30000;
    const total = subtotal + shipping;

    const handlePlaceOrder = () => {
        if (cart.length === 0) {
            Alert.alert('Lỗi', 'Giỏ hàng đang trống');
            return;
        }

        if (!address || !phone) {
            Alert.alert('Thiếu thông tin', 'Vui lòng đầy đủ thông tin giao hàng!');
            return;
        }

        const newOrder: Order = {
            id: `ORD${Math.floor(Math.random() * 1000000)}`,
            date: new Date().toISOString(),
            items: [...cart],
            total: total,
            status: 'PENDING',
            shippingAddress: `${phone} - ${address}`,
            paymentMethod: selectedPayment
        };

        addOrder(newOrder);

        Alert.alert(
            'Đặt hàng thành công!',
            `Mã đơn hàng của bạn là ${newOrder.id}`,
            [
                { text: 'Xem đơn hàng', onPress: () => navigation.replace('OrderHistory') },
                { text: 'Trang chủ', onPress: () => navigation.navigate('MainTabs', { screen: 'Home' }) }
            ]
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                    <Text style={{ fontSize: 20, color: theme.text }}>←</Text>
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.text }]}>{t('checkout')}</Text>
                <View style={{ width: 30 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Shipping info */}
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Thông tin giao hàng</Text>
                <Card style={styles.sectionCard}>
                    <Input label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                    <Input label="Địa chỉ" value={address} onChangeText={setAddress} multiline style={{ height: 60 }} />
                </Card>

                {/* Payment Methods */}
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Phương thức thanh toán</Text>
                <Card style={styles.sectionCard}>
                    {PAYMENT_METHODS.map((method) => (
                        <TouchableOpacity
                            key={method.id}
                            style={[styles.paymentRow, { borderBottomColor: theme.border }]}
                            onPress={() => setSelectedPayment(method.id)}
                        >
                            <Text style={{ fontSize: 20, marginRight: 15 }}>{method.icon}</Text>
                            <Text style={[styles.paymentText, { color: theme.text }, selectedPayment === method.id && { fontWeight: 'bold' }]}>{method.name}</Text>
                            <View style={[styles.radioOuter, { borderColor: theme.primary }]}>
                                {selectedPayment === method.id && <View style={[styles.radioInner, { backgroundColor: theme.primary }]} />}
                            </View>
                        </TouchableOpacity>
                    ))}
                </Card>

                {/* Order Summary */}
                <Text style={[styles.sectionTitle, { color: theme.text }]}>Tóm tắt đơn hàng ({cart.length} sản phẩm)</Text>
                <Card style={[styles.sectionCard, { marginBottom: 30 }]}>
                    {cart.map((item) => (
                        <View key={item.id} style={styles.summaryItem}>
                            <Text style={[styles.summaryItemName, { color: theme.textSecondary }]} numberOfLines={1}>
                                {item.quantity}x {item.product.name}
                            </Text>
                            <Text style={[styles.summaryItemPrice, { color: theme.text }]}>
                                {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                            </Text>
                        </View>
                    ))}

                    <View style={[styles.divider, { backgroundColor: theme.border }]} />

                    <View style={styles.summaryRow}>
                        <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Tạm tính</Text>
                        <Text style={[styles.summaryValue, { color: theme.text }]}>{subtotal.toLocaleString('vi-VN')}₫</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Phí vận chuyển</Text>
                        <Text style={[styles.summaryValue, { color: theme.text }]}>{shipping.toLocaleString('vi-VN')}₫</Text>
                    </View>
                    <View style={[styles.summaryRow, { marginTop: 10 }]}>
                        <Text style={[styles.totalLabel, { color: theme.text }]}>Tổng cộng</Text>
                        <Text style={[styles.totalValue, { color: theme.error }]}>{total.toLocaleString('vi-VN')}₫</Text>
                    </View>
                </Card>

            </ScrollView>

            <View style={[styles.bottomBar, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
                <View>
                    <Text style={{ color: theme.textSecondary, fontSize: 13 }}>Tổng thanh toán</Text>
                    <Text style={{ color: theme.error, fontSize: 20, fontWeight: 'bold' }}>{total.toLocaleString('vi-VN')}₫</Text>
                </View>
                <Button title="Đặt Hàng" onPress={handlePlaceOrder} style={{ width: 140 }} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 16, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },

    content: { padding: 16 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, marginTop: 10 },
    sectionCard: { marginBottom: 15 },

    paymentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
    paymentText: { flex: 1, fontSize: 15 },
    radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
    radioInner: { width: 10, height: 10, borderRadius: 5 },

    summaryItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    summaryItemName: { flex: 1, fontSize: 14, marginRight: 15 },
    summaryItemPrice: { fontSize: 14, fontWeight: '500' },
    divider: { height: 1, marginVertical: 12 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    summaryLabel: { fontSize: 14 },
    summaryValue: { fontSize: 14, fontWeight: '500' },
    totalLabel: { fontSize: 16, fontWeight: 'bold' },
    totalValue: { fontSize: 18, fontWeight: 'bold' },

    bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1 }
});

export default CheckoutScreen;
