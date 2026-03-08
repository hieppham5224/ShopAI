import React, { useState, useCallback, memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    RefreshControl,
    TouchableOpacity,
    Dimensions,
    FlatList,
    SafeAreaView
} from 'react-native';
import { useStore } from '../store/useStore';
import { CATEGORIES, BANNERS, FLASH_SALE } from '../data/homeMockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const { width } = Dimensions.get('window');

// Memoized Flash Sale Item for performance
const FlashSaleItem = memo(({ item, navigation, theme }: any) => (
    <Card style={[styles.productCard, { backgroundColor: theme.card }]} noPadding>
        <TouchableOpacity onPress={() => navigation.navigate('ProductDetail')} activeOpacity={0.9}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <Badge content="-40%" style={styles.discountBadge} />
            <View style={styles.productInfo}>
                <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
                <Text style={[styles.productPrice, { color: theme.error }]}>{item.price.toLocaleString('vi-VN')}₫</Text>
                <Text style={[styles.productOriginalPrice, { color: theme.textSecondary }]}>{item.originalPrice.toLocaleString('vi-VN')}₫</Text>
                <View style={styles.soldBar}>
                    <View style={[styles.soldProgress, { width: `${item.sold}%`, backgroundColor: theme.error }]} />
                    <Text style={styles.soldText}>Đã bán {item.sold}</Text>
                </View>
            </View>
        </TouchableOpacity>
    </Card>
));

const HomeScreen = ({ navigation }: any) => {
    const { theme, t } = useStore();
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 1500);
    }, []);

    const renderBanner = () => {
        return (
            <View style={styles.bannerContainer}>
                <ScrollView
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    style={styles.bannerScroll}
                >
                    {BANNERS.map((banner) => (
                        <View key={banner.id} style={styles.bannerSlide}>
                            <Image source={{ uri: banner.image }} style={styles.bannerImage} />
                            <View style={styles.bannerOverlay}>
                                <Text style={styles.bannerText}>{banner.title}</Text>
                            </View>
                        </View>
                    ))}
                </ScrollView>
            </View>
        );
    };

    const renderCategories = () => {
        return (
            <View style={[styles.section, { backgroundColor: theme.background }]}>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('categories')}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity key={cat.id} style={styles.categoryItem} activeOpacity={0.7}>
                            <View style={[styles.categoryIconContainer, { backgroundColor: cat.color }]}>
                                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                            </View>
                            <Text style={[styles.categoryName, { color: theme.textSecondary }]} numberOfLines={1}>{cat.name}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>
        );
    };

    const renderFlashSale = () => {
        return (
            <View style={[styles.section, { backgroundColor: theme.error + '1A' }]}>
                <View style={styles.flashSaleHeader}>
                    <Text style={[styles.flashSaleTitle, { color: theme.error }]}>{t('flashSale')}</Text>
                    <Text style={styles.flashSaleTimer}>02:15:30</Text>
                </View>
                <FlatList
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={FLASH_SALE}
                    keyExtractor={(item) => item.id}
                    // Optimizations
                    initialNumToRender={3}
                    maxToRenderPerBatch={5}
                    windowSize={3}
                    renderItem={({ item }) => <FlashSaleItem item={item} navigation={navigation} theme={theme} />}
                />
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Shop<Text style={{ color: theme.primary }}>AI</Text></Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />}
            >
                {renderBanner()}
                {renderCategories()}
                {renderFlashSale()}

                <View style={[styles.section, { backgroundColor: theme.background }]}>
                    <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('suggested')}</Text>
                    <View style={{ height: 200, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ color: theme.textSecondary }}>Đang tiếp tục phát triển chức năng Infinite Scroll...</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 15, paddingTop: 20, borderBottomWidth: 1 },
    headerTitle: { fontSize: 24, fontWeight: 'bold' },

    // Banner
    bannerContainer: { height: 180, marginBottom: 15 },
    bannerScroll: { flex: 1 },
    bannerSlide: { width: width, height: 180 },
    bannerImage: { width: '100%', height: '100%', resizeMode: 'cover' },
    bannerOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 15, backgroundColor: 'rgba(0,0,0,0.3)' },
    bannerText: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },

    section: { paddingVertical: 15, paddingHorizontal: 15, marginBottom: 10 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },

    // Categories
    categoryItem: { alignItems: 'center', width: 70, marginRight: 15 },
    categoryIconContainer: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
    categoryIcon: { fontSize: 24 },
    categoryName: { fontSize: 12, textAlign: 'center' },

    // Flash Sale
    flashSaleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    flashSaleTitle: { fontSize: 20, fontWeight: '900', fontStyle: 'italic' },
    flashSaleTimer: { fontSize: 13, backgroundColor: '#333', color: '#FFF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, fontWeight: 'bold' },
    productCard: { width: 140, marginRight: 12, overflow: 'hidden' },
    productImage: { width: '100%', height: 140, resizeMode: 'cover' },
    discountBadge: { position: 'absolute', top: 8, left: 8 },
    productInfo: { padding: 10 },
    productName: { fontSize: 13, height: 35, marginBottom: 5 },
    productPrice: { fontSize: 15, fontWeight: 'bold' },
    productOriginalPrice: { fontSize: 12, textDecorationLine: 'line-through', marginBottom: 8 },
    soldBar: { height: 14, backgroundColor: '#FFE0E0', borderRadius: 7, overflow: 'hidden', justifyContent: 'center' },
    soldProgress: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 7 },
    soldText: { fontSize: 9, color: '#FFF', textAlign: 'center', fontWeight: 'bold', zIndex: 1 },
});

export default HomeScreen;
