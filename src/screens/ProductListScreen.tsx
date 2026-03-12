import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, SafeAreaView, Dimensions, Text, TouchableOpacity, Keyboard, ActivityIndicator } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import debounce from 'lodash/debounce';
import { useStore } from '../store/useStore';
import { fetchProductsAPI, CATEGORIES } from '../data/homeMockData';
import Input from '../components/ui/Input';
import ProductCard from '../components/product/ProductCard';
import Skeleton from '../components/ui/Skeleton';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

const { width } = Dimensions.get('window');

// Adaptive grid based on screen size (Responsive Design)
const getNumColumns = () => {
    if (width > 800) return 4;
    if (width > 600) return 3;
    return 2;
};

const ProductListScreen = ({ navigation }: any) => {
    const { theme } = useStore();
    const [products, setProducts] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasNextPage, setHasNextPage] = useState(true);

    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    
    const [filterVisible, setFilterVisible] = useState(false);
    const [selectedCat, setSelectedCat] = useState('Tất cả');

    const numColumns = useMemo(() => getNumColumns(), []);

    const loadProducts = async (pageNumber: number, category: string, reset: boolean = false) => {
        try {
            if (reset) {
                setLoading(true);
                setProducts([]);
            } else {
                setLoadingMore(true);
            }
            
            const response = await fetchProductsAPI(pageNumber, 20, category);
            
            if (reset) {
                setProducts(response.data);
            } else {
                setProducts(prev => [...prev, ...response.data]);
            }
            
            setHasNextPage(response.hasNextPage);
            setPage(pageNumber);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    useEffect(() => {
        loadProducts(1, selectedCat, true);
    }, [selectedCat]);

    const handleLoadMore = () => {
        if (!loadingMore && hasNextPage) {
            loadProducts(page + 1, selectedCat);
        }
    };

    // Debounced Search
    const debouncedSearch = useCallback(
        debounce((text: string) => {
            console.log('Searching for:', text);
            // In a real app, we'd trigger an API search here
            if (text.length > 0) setIsSearching(true);
            else setIsSearching(false);
        }, 500),
        []
    );

    const handleSearchChange = (text: string) => {
        setQuery(text);
        debouncedSearch(text);
    };

    const clearSearch = () => {
        setQuery('');
        setIsSearching(false);
        Keyboard.dismiss();
    };

    // Memoize Filtered Data (Local search fallback)
    const displayProducts = useMemo(() => {
        if (isSearching && query) {
            return products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
        }
        return products;
    }, [products, isSearching, query]);

    const renderItem = useCallback(({ item, index }: any) => (
        <View style={styles.cardWrapper}>
            <ProductCard 
                item={item} 
                index={index} 
                numColumns={numColumns} 
                onPress={() => navigation.navigate('ProductDetail', { product: item })} 
                onFavorite={() => console.log('Favorited')}
                onDelete={() => console.log('Deleted')}
            />
        </View>
    ), [navigation, numColumns]);

    const renderFooter = () => {
        if (!loadingMore) return <View style={{ height: 20 }} />;
        return (
            <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={theme.primary} />
                <Text style={{ color: theme.textSecondary, marginLeft: 10 }}>Đang tải thêm...</Text>
            </View>
        );
    };

    const renderEmpty = () => {
        if (loading) {
            return (
                <View style={styles.skeletonContainer}>
                    {Array.from({ length: 6 }).map((_, i) => (
                        <View key={i} style={[styles.cardWrapper, { marginBottom: 15 }]}>
                            <Skeleton height={240} borderRadius={12} />
                        </View>
                    ))}
                </View>
            );
        }
        return (
            <View style={styles.emptyContainer}>
                <Text style={{ fontSize: 40, marginBottom: 10 }}>📦</Text>
                <Text style={{ color: theme.textSecondary }}>Không tìm thấy sản phẩm nào</Text>
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Search Header */}
            <View style={[styles.searchHeader, { borderBottomColor: theme.border }]}>
                <View style={{ flex: 1 }}>
                    <Input
                        placeholder="Tìm kiếm với độ trễ (Debounce)..."
                        value={query}
                        onChangeText={handleSearchChange}
                        leftIcon={<Text style={{ fontSize: 18 }}>🔍</Text>}
                        rightIcon={query.length > 0 ? <Text style={{ fontSize: 18, color: theme.textSecondary }}>✖️</Text> : <Text style={{ fontSize: 18, color: theme.textSecondary }}>🎤</Text>}
                        onRightIconPress={query.length > 0 ? clearSearch : () => { }}
                        style={{ marginBottom: 0, height: 44, backgroundColor: theme.card, color: theme.text, borderColor: theme.border }}
                    />
                </View>
                <TouchableOpacity style={[styles.filterBtn, { backgroundColor: theme.card }]} onPress={() => setFilterVisible(true)}>
                    <Text style={{ fontSize: 20 }}>⚙️</Text>
                </TouchableOpacity>
            </View>

            {/* FlashList */}
            <View style={styles.listContainer}>
                <FlashList
                    data={displayProducts}
                    renderItem={renderItem}
                    {...{ estimatedItemSize: 250 }}
                    numColumns={numColumns}
                    keyExtractor={(item) => item.id}
                    onEndReached={handleLoadMore}
                    onEndReachedThreshold={0.5} // load more when 50% from bottom
                    ListFooterComponent={renderFooter}
                    ListEmptyComponent={renderEmpty}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    // Optimizations for FlashList memory mapping
                    removeClippedSubviews={false} // FlashList handles recycling itself safely
                />
            </View>

            {/* Filter Modal */}
            <Modal visible={filterVisible} onClose={() => setFilterVisible(false)} position="bottom">
                <Text style={[styles.filterTitle, { color: theme.text }]}>Lọc Danh Mục</Text>
                <View style={styles.chipContainer}>
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat.id}
                            onPress={() => setSelectedCat(cat.name)}
                            style={[
                                styles.chip,
                                { borderColor: theme.border, backgroundColor: theme.card },
                                selectedCat === cat.name && { borderColor: theme.primary, backgroundColor: theme.primary + '20' }
                            ]}
                        >
                            <Text style={[
                                styles.chipText,
                                { color: theme.textSecondary },
                                selectedCat === cat.name && { color: theme.primary, fontWeight: '600' }
                            ]}>{cat.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <Button title="Áp dụng" onPress={() => setFilterVisible(false)} style={{ marginTop: 20 }} />
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    searchHeader: { flexDirection: 'row', padding: 16, alignItems: 'center', borderBottomWidth: 1 },
    filterBtn: { marginLeft: 12, width: 44, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
    
    listContainer: { flex: 1 },
    listContent: { paddingHorizontal: 16, paddingVertical: 10 },
    cardWrapper: {
        flex: 1,
        paddingHorizontal: 5
    },
    
    footerLoader: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 20 },
    
    skeletonContainer: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 11, paddingTop: 10 },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },

    // Filter Modal
    filterTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
    chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
    chip: { borderWidth: 1, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
    chipText: { fontSize: 13 },
});

export default ProductListScreen;
