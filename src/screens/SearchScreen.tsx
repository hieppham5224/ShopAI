import React, { useState } from 'react';
import {
    View, Text, StyleSheet, SafeAreaView, ScrollView,
    TouchableOpacity, Keyboard, FlatList, Image
} from 'react-native';
import { useStore } from '../store/useStore';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

// Mock Data
const RECENT_SEARCHES = ['Áo thun', 'Quần kaki', 'Giày đi bộ'];
const TRENDING_SEARCHES = ['Túi xách', 'Đồng hồ nam', 'Dép Crocs', 'Mũ lưỡi trai', 'Áo sơ mi'];

const MOCK_RESULTS = [
    { id: '1', name: 'Áo thun nam Basic cổ tròn', price: 99000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', rating: 4.8 },
    { id: '2', name: 'Áo thun Polo thể thao cao cấp', price: 159000, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400', rating: 4.5 },
];

const FILTER_CATEGORIES = ['Tất cả', 'Áo', 'Quần', 'Phụ kiện', 'Giày'];
const FILTER_SORTS = ['Mới nhất', 'Giá tăng dần', 'Giá giảm dần', 'Đánh giá cao'];

const SearchScreen = ({ navigation }: any) => {
    const { theme, t } = useStore();
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [filterVisible, setFilterVisible] = useState(false);

    // Filter States
    const [selectedCat, setSelectedCat] = useState('Tất cả');
    const [selectedSort, setSelectedSort] = useState('Mới nhất');

    const handleSearch = (text: string) => {
        setQuery(text);
        if (text.length > 0) setIsSearching(true);
        else setIsSearching(false);
    };

    const clearSearch = () => {
        setQuery('');
        setIsSearching(false);
        Keyboard.dismiss();
    };

    const renderFilterModal = () => (
        <Modal visible={filterVisible} onClose={() => setFilterVisible(false)} position="bottom">
            <View style={styles.filterHeader}>
                <Text style={[styles.filterTitle, { color: theme.text }]}>Lọc Sản Phẩm</Text>
                <TouchableOpacity onPress={() => setFilterVisible(false)}>
                    <Text style={{ fontSize: 24, color: theme.textSecondary }}>✕</Text>
                </TouchableOpacity>
            </View>

            <Text style={[styles.filterSectionTitle, { color: theme.text }]}>Danh mục</Text>
            <View style={styles.chipContainer}>
                {FILTER_CATEGORIES.map(cat => (
                    <TouchableOpacity
                        key={cat}
                        onPress={() => setSelectedCat(cat)}
                        style={[
                            styles.chip,
                            { borderColor: theme.border, backgroundColor: theme.card },
                            selectedCat === cat && { borderColor: theme.primary, backgroundColor: theme.primary + '20' }
                        ]}
                    >
                        <Text style={[
                            styles.chipText,
                            { color: theme.textSecondary },
                            selectedCat === cat && { color: theme.primary, fontWeight: '600' }
                        ]}>{cat}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={[styles.filterSectionTitle, { color: theme.text }]}>Sắp xếp theo</Text>
            <View style={styles.chipContainer}>
                {FILTER_SORTS.map(sort => (
                    <TouchableOpacity
                        key={sort}
                        onPress={() => setSelectedSort(sort)}
                        style={[
                            styles.chip,
                            { borderColor: theme.border, backgroundColor: theme.card },
                            selectedSort === sort && { borderColor: theme.primary, backgroundColor: theme.primary + '20' }
                        ]}
                    >
                        <Text style={[
                            styles.chipText,
                            { color: theme.textSecondary },
                            selectedSort === sort && { color: theme.primary, fontWeight: '600' }
                        ]}>{sort}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Button title="Áp dụng bộ lọc" onPress={() => setFilterVisible(false)} style={{ marginTop: 20 }} />
        </Modal>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            {/* Search Header */}
            <View style={[styles.searchHeader, { borderBottomColor: theme.border }]}>
                <View style={{ flex: 1 }}>
                    <Input
                        placeholder="Tìm kiếm sản phẩm..."
                        value={query}
                        onChangeText={handleSearch}
                        leftIcon={<Text style={{ fontSize: 18 }}>🔍</Text>}
                        rightIcon={query.length > 0 ? <Text style={{ fontSize: 18, color: theme.textSecondary }}>✖️</Text> : <Text style={{ fontSize: 18, color: theme.textSecondary }}>🎤</Text>}
                        onRightIconPress={query.length > 0 ? clearSearch : () => { }}
                        style={{ marginBottom: 0, height: 44, backgroundColor: theme.card, color: theme.text, borderColor: theme.border }} // override margin
                    />
                </View>
                <TouchableOpacity style={[styles.filterBtn, { backgroundColor: theme.card }]} onPress={() => setFilterVisible(true)}>
                    <Text style={{ fontSize: 20 }}>⚙️</Text>
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            {isSearching ? (
                // Search Results
                <FlatList
                    data={MOCK_RESULTS}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.resultsGrid}
                    columnWrapperStyle={styles.rowResult}
                    renderItem={({ item }) => (
                        <Card style={[styles.resultCard, { backgroundColor: theme.card }]} noPadding>
                            <TouchableOpacity onPress={() => navigation.navigate('ProductDetail')} activeOpacity={0.9}>
                                <Image source={{ uri: item.image }} style={styles.resultImage} />
                                <View style={styles.resultInfo}>
                                    <Text style={[styles.resultName, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text style={[styles.resultPrice, { color: theme.error }]}>{item.price.toLocaleString('vi-VN')}₫</Text>
                                        <Text style={[styles.resultRating, { color: theme.textSecondary }]}>⭐ {item.rating}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </Card>
                    )}
                    ListHeaderComponent={
                        <Text style={[styles.resultHeader, { color: theme.text }]}>Kết quả tìm kiếm cho "{query}"</Text>
                    }
                />
            ) : (
                // Empty State: Recent & Trending
                <ScrollView style={styles.contentPadded} showsVerticalScrollIndicator={false}>
                    {/* Recent Searches */}
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>Tìm kiếm gần đây</Text>
                        <TouchableOpacity><Text style={[styles.clearText, { color: theme.textSecondary }]}>Xóa tất cả</Text></TouchableOpacity>
                    </View>
                    <View style={styles.historyList}>
                        {RECENT_SEARCHES.map((item, index) => (
                            <TouchableOpacity key={index} style={[styles.historyItem, { borderBottomColor: theme.border }]} onPress={() => handleSearch(item)}>
                                <Text style={{ color: theme.textSecondary, marginRight: 10 }}>🕒</Text>
                                <Text style={[styles.historyText, { color: theme.text }]}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Trending Searches */}
                    <View style={[styles.sectionHeader, { marginTop: 20 }]}>
                        <Text style={[styles.sectionTitle, { color: theme.text }]}>Tìm kiếm phổ biến</Text>
                    </View>
                    <View style={styles.chipContainer}>
                        {TRENDING_SEARCHES.map((item, index) => (
                            <TouchableOpacity key={index} style={[styles.trendingChip, { backgroundColor: theme.error + '20' }]} onPress={() => handleSearch(item)}>
                                <Text style={[styles.trendingText, { color: theme.error }]}>🔥 {item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            )}

            {renderFilterModal()}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    searchHeader: { flexDirection: 'row', padding: 16, alignItems: 'center', borderBottomWidth: 1 },
    filterBtn: { marginLeft: 12, width: 44, height: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },

    contentPadded: { padding: 16 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold' },
    clearText: { fontSize: 13 },

    historyList: { marginBottom: 10 },
    historyItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
    historyText: { fontSize: 14 },

    chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
    trendingChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20 },
    trendingText: { fontSize: 13 },

    // Results Grid
    resultsGrid: { padding: 10 },
    resultHeader: { fontSize: 16, fontWeight: '600', marginBottom: 15, paddingHorizontal: 5 },
    rowResult: { justifyContent: 'space-between' },
    resultCard: { width: '48%', marginBottom: 15, overflow: 'hidden' },
    resultImage: { width: '100%', height: 160, resizeMode: 'cover' },
    resultInfo: { padding: 10 },
    resultName: { fontSize: 13, height: 36, marginBottom: 8 },
    resultPrice: { fontSize: 15, fontWeight: 'bold' },
    resultRating: { fontSize: 12 },

    // Filter Modal
    filterHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    filterTitle: { fontSize: 18, fontWeight: 'bold' },
    filterSectionTitle: { fontSize: 15, fontWeight: '600', marginBottom: 12, marginTop: 10 },
    chip: { borderWidth: 1, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
    chipText: { fontSize: 13 },
});

export default SearchScreen;
