import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useStore, Order } from '../store/useStore';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const TABS = ['Tất cả', 'Chưa thanh toán', 'Đang xử lý', 'Đang giao', 'Đã giao', 'Đã hủy'];

const OrderHistoryScreen = ({ navigation }: any) => {
    const { orders, theme, t } = useStore();
    const [activeTab, setActiveTab] = useState('Tất cả');

    // Simple hardcoded mapping for demo since all are 'PENDING' right now
    const filteredOrders = orders.filter(o =>
        activeTab === 'Tất cả' ? true :
            activeTab === 'Đang xử lý' && o.status === 'PENDING'
    );

    const renderOrder = ({ item }: { item: Order }) => {
        const firstItem = item.items[0];
        const moreItemsCount = item.items.length - 1;

        let statusColor = theme.primary;
        let statusText = 'Đang xử lý';
        if (item.status === 'DELIVERED') { statusColor = theme.success; statusText = 'Đã giao'; }
        if (item.status === 'CANCELLED') { statusColor = theme.error; statusText = 'Đã huỷ'; }
        if (item.status === 'SHIPPING') { statusColor = '#f39c12'; statusText = 'Đang giao'; }

        return (
            <Card style={[styles.orderCard, { backgroundColor: theme.card }]} noPadding>
                <View style={[styles.orderHeader, { borderBottomColor: theme.border }]}>
                    <Text style={[styles.orderId, { color: theme.text }]}>{item.id}</Text>
                    <Text style={[styles.orderStatus, { color: statusColor }]}>{statusText}</Text>
                </View>

                <View style={styles.orderContent}>
                    {firstItem && (
                        <Image source={{ uri: firstItem.product.images[0] }} style={[styles.itemImage, { backgroundColor: theme.background }]} />
                    )}
                    <View style={styles.itemInfo}>
                        <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>{firstItem?.product.name}</Text>
                        <Text style={[styles.itemVariant, { color: theme.textSecondary }]}>Phân loại: {firstItem?.selectedColor}, Size {firstItem?.selectedSize}</Text>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={[styles.itemPrice, { color: theme.text }]}>{(firstItem?.product.price || 0).toLocaleString('vi-VN')}₫</Text>
                            <Text style={[styles.itemQty, { color: theme.textSecondary }]}>x{firstItem?.quantity}</Text>
                        </View>
                    </View>
                </View>

                {moreItemsCount > 0 && (
                    <View style={styles.moreItemsRow}>
                        <Text style={[styles.moreItemsText, { color: theme.textSecondary }]}>Xem thêm {moreItemsCount} sản phẩm khác</Text>
                    </View>
                )}

                <View style={[styles.divider, { backgroundColor: theme.border }]} />

                <View style={styles.orderFooter}>
                    <Text style={[styles.footerLabel, { color: theme.textSecondary }]}>Tổng thanh toán:</Text>
                    <Text style={[styles.footerTotal, { color: theme.error }]}>{item.total.toLocaleString('vi-VN')}₫</Text>
                </View>

                <View style={[styles.actionRow, { borderTopColor: theme.border }]}>
                    <TouchableOpacity style={[styles.actionBtnOutline, { borderColor: theme.primary }]}><Text style={[styles.actionBtnText, { color: theme.primary }]}>Mua Lại</Text></TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtnSolid, { backgroundColor: theme.primary }]}><Text style={[styles.actionBtnText, { color: '#FFF' }]}>Đánh giá</Text></TouchableOpacity>
                </View>
            </Card>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>
                    <Text style={{ fontSize: 20, color: theme.text }}>←</Text>
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: theme.text }]}>{t('orderHistory')}</Text>
                <View style={{ width: 30 }} />
            </View>

            <View style={[styles.tabsWrapper, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={TABS}
                    keyExtractor={item => item}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.tabItem,
                                activeTab === item && [styles.tabActive, { backgroundColor: theme.primary + '20' }]
                            ]}
                            onPress={() => setActiveTab(item)}
                        >
                            <Text style={[
                                styles.tabText,
                                { color: theme.textSecondary },
                                activeTab === item && [styles.tabTextActive, { color: theme.primary }]
                            ]}>{item}</Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            {filteredOrders.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={{ fontSize: 50, marginBottom: 15 }}>📦</Text>
                    <Text style={[styles.emptyText, { color: theme.textSecondary }]}>Chưa có đơn hàng nào</Text>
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
    container: { flex: 1 },
    header: { padding: 16, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },

    tabsWrapper: { borderBottomWidth: 1, paddingVertical: 10 },
    tabItem: { paddingHorizontal: 16, paddingVertical: 8, marginHorizontal: 5, borderRadius: 20 },
    tabActive: { backgroundColor: '#E3F2FD' },
    tabText: { fontSize: 13, fontWeight: '500' },
    tabTextActive: { fontWeight: 'bold' },

    listContent: { padding: 16 },
    orderCard: { marginBottom: 16, overflow: 'hidden' }, // Custom card override
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1 },
    orderId: { fontSize: 13, fontWeight: 'bold' },
    orderStatus: { fontSize: 13, fontWeight: 'bold' },

    orderContent: { flexDirection: 'row', padding: 12 },
    itemImage: { width: 70, height: 70, borderRadius: 6, marginRight: 12 },
    itemInfo: { flex: 1, justifyContent: 'space-between' },
    itemName: { fontSize: 14 },
    itemVariant: { fontSize: 12 },
    itemPrice: { fontSize: 14, fontWeight: '500' },
    itemQty: { fontSize: 13, fontWeight: 'bold' },

    moreItemsRow: { paddingHorizontal: 12, paddingBottom: 10 },
    moreItemsText: { fontSize: 12, textAlign: 'center' },

    divider: { height: 1, marginHorizontal: 12 },

    orderFooter: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'baseline', padding: 12 },
    footerLabel: { fontSize: 13, marginRight: 8 },
    footerTotal: { fontSize: 16, fontWeight: 'bold' },

    actionRow: { flexDirection: 'row', justifyContent: 'flex-end', padding: 12, borderTopWidth: 1 },
    actionBtnOutline: { borderWidth: 1, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, marginLeft: 10 },
    actionBtnSolid: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6, marginLeft: 10 },
    actionBtnText: { fontSize: 13, fontWeight: '500' },

    emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { fontSize: 15 }
});

export default OrderHistoryScreen;
