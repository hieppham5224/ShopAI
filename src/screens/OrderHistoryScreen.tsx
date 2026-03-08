import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useStore, Order } from '../store/useStore';
import { Colors } from '../constants/colors';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const TABS = ['Tất cả', 'Chưa thanh toán', 'Đang xử lý', 'Đang giao', 'Đã giao', 'Đã hủy'];

const OrderHistoryScreen = ({ navigation }: any) => {
    const orders = useStore(state => state.orders);
    const [activeTab, setActiveTab] = useState('Tất cả');

    // Simple hardcoded mapping for demo since all are 'PENDING' right now
    const filteredOrders = orders.filter(o =>
        activeTab === 'Tất cả' ? true :
            activeTab === 'Đang xử lý' && o.status === 'PENDING'
    );

    const renderOrder = ({ item }: { item: Order }) => {
        const firstItem = item.items[0];
        const moreItemsCount = item.items.length - 1;

        let statusColor = Colors.primary;
        let statusText = 'Đang xử lý';
        if (item.status === 'DELIVERED') { statusColor = Colors.success; statusText = 'Đã giao'; }
        if (item.status === 'CANCELLED') { statusColor = Colors.error; statusText = 'Đã huỷ'; }
        if (item.status === 'SHIPPING') { statusColor = '#f39c12'; statusText = 'Đang giao'; }

        return (
            <Card style={styles.orderCard}>
                <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>{item.id}</Text>
                    <Text style={[styles.orderStatus, { color: statusColor }]}>{statusText}</Text>
                </View>

                <View style={styles.orderContent}>
                    {firstItem && (
                        <Image source={{ uri: firstItem.product.images[0] }} style={styles.itemImage} />
                    )}
                    <View style={styles.itemInfo}>
                        <Text style={styles.itemName} numberOfLines={2}>{firstItem?.product.name}</Text>
                        <Text style={styles.itemVariant}>Phân loại: {firstItem?.selectedColor}, Size {firstItem?.selectedSize}</Text>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={styles.itemPrice}>{(firstItem?.product.price || 0).toLocaleString('vi-VN')}₫</Text>
                            <Text style={styles.itemQty}>x{firstItem?.quantity}</Text>
                        </View>
                    </View>
                </View>

                {moreItemsCount > 0 && (
                    <View style={styles.moreItemsRow}>
                        <Text style={styles.moreItemsText}>Xem thêm {moreItemsCount} sản phẩm khác</Text>
                    </View>
                )}

                <View style={styles.divider} />

                <View style={styles.orderFooter}>
                    <Text style={styles.footerLabel}>Tổng thanh toán:</Text>
                    <Text style={styles.footerTotal}>{item.total.toLocaleString('vi-VN')}₫</Text>
                </View>

                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionBtnOutline}><Text style={styles.actionBtnText}>Mua Lại</Text></TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtnSolid}><Text style={[styles.actionBtnText, { color: Colors.white }]}>Đánh giá</Text></TouchableOpacity>
                </View>
            </Card>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                    <Text style={{ fontSize: 20 }}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Đơn Hàng Của Tôi</Text>
                <View style={{ width: 30 }} />
            </View>

            <View style={styles.tabsWrapper}>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={TABS}
                    keyExtractor={item => item}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[styles.tabItem, activeTab === item && styles.tabActive]}
                            onPress={() => setActiveTab(item)}
                        >
                            <Text style={[styles.tabText, activeTab === item && styles.tabTextActive]}>{item}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            {filteredOrders.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={{ fontSize: 50, marginBottom: 15 }}>📦</Text>
                    <Text style={styles.emptyText}>Chưa có đơn hàng nào</Text>
                </View>
            ) : (
                <FlatList
                    data={filteredOrders}
                    keyExtractor={item => item.id}
                    renderItem={renderOrder}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5' },
    header: { padding: 16, backgroundColor: Colors.white, borderBottomWidth: 1, borderColor: '#EEE', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.text },

    tabsWrapper: { backgroundColor: Colors.white, borderBottomWidth: 1, borderColor: '#EEE', paddingVertical: 10 },
    tabItem: { paddingHorizontal: 16, paddingVertical: 8, marginHorizontal: 5, borderRadius: 20 },
    tabActive: { backgroundColor: '#E3F2FD' },
    tabText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '500' },
    tabTextActive: { color: Colors.primary, fontWeight: 'bold' },

    listContent: { padding: 16 },
    orderCard: { marginBottom: 16, padding: 0, overflow: 'hidden' }, // Custom card override
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderColor: '#FAFAFA' },
    orderId: { fontSize: 13, fontWeight: 'bold', color: Colors.text },
    orderStatus: { fontSize: 13, fontWeight: 'bold' },

    orderContent: { flexDirection: 'row', padding: 12 },
    itemImage: { width: 70, height: 70, backgroundColor: '#EEE', borderRadius: 6, marginRight: 12 },
    itemInfo: { flex: 1, justifyContent: 'space-between' },
    itemName: { fontSize: 14, color: Colors.text },
    itemVariant: { fontSize: 12, color: Colors.textSecondary },
    itemPrice: { fontSize: 14, color: Colors.text, fontWeight: '500' },
    itemQty: { fontSize: 13, color: Colors.textSecondary, fontWeight: 'bold' },

    moreItemsRow: { paddingHorizontal: 12, paddingBottom: 10 },
    moreItemsText: { fontSize: 12, color: Colors.textSecondary, textAlign: 'center' },

    divider: { height: 1, backgroundColor: '#EEE', marginHorizontal: 12 },

    orderFooter: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'baseline', padding: 12 },
    footerLabel: { fontSize: 13, color: Colors.textSecondary, marginRight: 8 },
    footerTotal: { fontSize: 16, fontWeight: 'bold', color: Colors.error },

    actionRow: { flexDirection: 'row', justifyContent: 'flex-end', padding: 12, borderTopWidth: 1, borderColor: '#FAFAFA' },
    actionBtnOutline: { borderWidth: 1, borderColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, marginLeft: 10 },
    actionBtnSolid: { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, marginLeft: 10 },
    actionBtnText: { color: Colors.primary, fontSize: 13, fontWeight: '500' },

    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { fontSize: 15, color: Colors.textSecondary }
});

export default OrderHistoryScreen;
