import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { useStore, Order } from '../store/useStore';
import { Colors } from '../constants/colors';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

const PAYMENT_METHODS = [
    { id: 'cod', name: 'Thanh toán khi nhận hàng (COD)', icon: '💵' },
    { id: 'card', name: 'Thẻ Tín dụng / Ghi nợ', icon: '💳' },
    { id: 'wallet', name: 'Ví điện tử', icon: '📱' },
];

const CheckoutScreen = ({ navigation }: any) => {
    const { cart, addOrder } = useStore();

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
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                    <Text style={{ fontSize: 20 }}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Thanh Toán</Text>
                <View style={{ width: 30 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Shipping info */}
                <Text style={styles.sectionTitle}>Thông tin giao hàng</Text>
                <Card style={styles.sectionCard}>
                    <Input label="Số điện thoại" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                    <Input label="Địa chỉ" value={address} onChangeText={setAddress} multiline style={{ height: 60 }} />
                </Card>

                {/* Payment Methods */}
                <Text style={styles.sectionTitle}>Phương thức thanh toán</Text>
                <Card style={styles.sectionCard}>
                    {PAYMENT_METHODS.map((method) => (
                        <TouchableOpacity
                            key={method.id}
                            style={styles.paymentRow}
                            onPress={() => setSelectedPayment(method.id)}
                        >
                            <Text style={{ fontSize: 20, marginRight: 15 }}>{method.icon}</Text>
                            <Text style={[styles.paymentText, selectedPayment === method.id && { fontWeight: 'bold' }]}>{method.name}</Text>
                            <View style={styles.radioOuter}>
                                {selectedPayment === method.id && <View style={styles.radioInner} />}
                            </View>
                        </TouchableOpacity>
                    ))}
                </Card>

                {/* Order Summary */}
                <Text style={styles.sectionTitle}>Tóm tắt đơn hàng ({cart.length} sản phẩm)</Text>
                <Card style={[styles.sectionCard, { marginBottom: 30 }]}>
                    {cart.map((item) => (
                        <View key={item.id} style={styles.summaryItem}>
                            <Text style={styles.summaryItemName} numberOfLines={1}>
                                {item.quantity}x {item.product.name}
                            </Text>
                            <Text style={styles.summaryItemPrice}>
                                {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                            </Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Tạm tính</Text>
                        <Text style={styles.summaryValue}>{subtotal.toLocaleString('vi-VN')}₫</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Phí vận chuyển</Text>
                        <Text style={styles.summaryValue}>{shipping.toLocaleString('vi-VN')}₫</Text>
                    </View>
                    <View style={[styles.summaryRow, { marginTop: 10 }]}>
                        <Text style={styles.totalLabel}>Tổng cộng</Text>
                        <Text style={styles.totalValue}>{total.toLocaleString('vi-VN')}₫</Text>
                    </View>
                </Card>

            </ScrollView>

            <View style={styles.bottomBar}>
                <View>
                    <Text style={{ color: Colors.textSecondary, fontSize: 13 }}>Tổng thanh toán</Text>
                    <Text style={{ color: Colors.error, fontSize: 20, fontWeight: 'bold' }}>{total.toLocaleString('vi-VN')}₫</Text>
                </View>
                <Button title="Đặt Hàng" onPress={handlePlaceOrder} style={{ width: 140 }} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5' },
    header: { padding: 16, backgroundColor: Colors.white, borderBottomWidth: 1, borderColor: '#EEE', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },

    content: { padding: 16 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: Colors.text, marginBottom: 12, marginTop: 10 },
    sectionCard: { marginBottom: 15 },

    paymentRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#FAFAFA' },
    paymentText: { flex: 1, fontSize: 15, color: Colors.text },
    radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
    radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },

    summaryItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    summaryItemName: { flex: 1, fontSize: 14, color: Colors.textSecondary, marginRight: 15 },
    summaryItemPrice: { fontSize: 14, fontWeight: '500', color: Colors.text },
    divider: { height: 1, backgroundColor: '#EEE', marginVertical: 12 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    summaryLabel: { color: Colors.textSecondary, fontSize: 14 },
    summaryValue: { color: Colors.text, fontSize: 14, fontWeight: '500' },
    totalLabel: { color: Colors.text, fontSize: 16, fontWeight: 'bold' },
    totalValue: { color: Colors.error, fontSize: 18, fontWeight: 'bold' },

    bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: Colors.white, borderTopWidth: 1, borderColor: '#EEE' }
});

export default CheckoutScreen;
