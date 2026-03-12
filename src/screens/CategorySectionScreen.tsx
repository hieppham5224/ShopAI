import React, { useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, SectionList, Dimensions } from 'react-native';
import { useStore } from '../store/useStore';
import { ALL_PRODUCTS, CATEGORIES } from '../data/homeMockData';
import ProductCard from '../components/product/ProductCard';

const { width } = Dimensions.get('window');

// Adaptive layout
const numColumns = width > 600 ? 3 : 2;

const CategorySectionScreen = ({ navigation }: any) => {
    const { theme } = useStore();

    // Grouping the flat list of products into sections
    const sections = useMemo(() => {
        const grouped = CATEGORIES.slice(1).map(cat => ({ // Skip "Tất cả"
            title: cat.name,
            icon: cat.icon,
            data: [
                // Wrap the entire list of products for this category inside a single array
                // to render them as a horizontal FlashList or a Grid inside the SectionItem
                ALL_PRODUCTS.filter(p => p.category === cat.name).slice(0, 6) 
            ]
        }));
        return grouped;
    }, []);

    const renderSectionHeader = ({ section }: any) => (
        <View style={[styles.sectionHeader, { backgroundColor: theme.background }]}>
            <Text style={{ fontSize: 24, marginRight: 10 }}>{section.icon}</Text>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{section.title}</Text>
        </View>
    );

    const renderItem = ({ item }: { item: any[] }) => {
        // Here, 'item' is an array of products belonging to the section
        return (
            <View style={styles.gridContainer}>
                {item.map((product, index) => (
                    <View key={product.id} style={styles.cardWrapper}>
                        <ProductCard 
                            item={product} 
                            index={index} 
                            numColumns={numColumns} 
                            onPress={() => navigation.navigate('ProductDetail', { product })} 
                        />
                    </View>
                ))}
            </View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Danh mục</Text>
            </View>
            <SectionList
                sections={sections}
                keyExtractor={(item, index) => item[0]?.id + index}
                renderSectionHeader={renderSectionHeader}
                renderItem={renderItem}
                stickySectionHeadersEnabled={true}
                initialNumToRender={2} // Optimizations
                windowSize={3}
                maxToRenderPerBatch={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 15, borderBottomWidth: 1 },
    headerTitle: { fontSize: 20, fontWeight: 'bold' },
    
    listContent: { paddingBottom: 20 },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#CCC'
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: 10,
    },
    cardWrapper: {
        width: `${100 / numColumns}%`,
        padding: 5
    }
});

export default CategorySectionScreen;
