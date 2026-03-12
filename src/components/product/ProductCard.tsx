import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { FadeInDown, Layout, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import FastImage from 'react-native-fast-image';
import { Swipeable } from 'react-native-gesture-handler';
import { useStore } from '../../store/useStore';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

const { width } = Dimensions.get('window');

interface ProductCardProps {
    item: any;
    onPress: () => void;
    onFavorite?: () => void;
    onDelete?: () => void;
    numColumns?: number;
    index?: number;
}

const ProductCard = ({ item, onPress, onFavorite, onDelete, numColumns = 2, index = 0 }: ProductCardProps) => {
    const { theme } = useStore();
    const scale = useSharedValue(1);

    const cardWidth = (width - 32 - (numColumns - 1) * 10) / numColumns;

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }));

    const handlePressIn = () => {
        scale.value = withTiming(0.95, { duration: 100 });
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 10, stiffness: 200 });
    };

    const renderRightActions = () => {
        if (!onFavorite && !onDelete) return null;
        return (
            <View style={styles.swipeActionsContainer}>
                {onFavorite && (
                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.primary }]} onPress={onFavorite}>
                        <Text style={styles.actionText}>❤️</Text>
                    </TouchableOpacity>
                )}
                {onDelete && (
                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.error }]} onPress={onDelete}>
                        <Text style={styles.actionText}>🗑️</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    return (
        <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
            <Animated.View
                entering={FadeInDown.delay(index * 50).duration(400)}
                layout={Layout.springify()}
                style={[animatedStyle, { width: cardWidth, marginBottom: 15 }]}
            >
                <Card style={[styles.card, { backgroundColor: theme.card }]} noPadding>
                    <TouchableOpacity
                        onPress={onPress}
                        onPressIn={handlePressIn}
                        onPressOut={handlePressOut}
                        activeOpacity={1}
                        delayLongPress={200}
                    >
                        <FastImage
                            style={styles.image}
                            source={{ uri: item.image, priority: FastImage.priority.normal }}
                            resizeMode={FastImage.resizeMode.cover}
                        />
                        {item.originalPrice && <Badge content={`-${Math.round((1 - item.price / item.originalPrice) * 100)}%`} style={styles.badge} />}

                        <View style={styles.info}>
                            <Text style={[styles.name, { color: theme.text }]} numberOfLines={2}>{item.name}</Text>
                            <View style={styles.priceRow}>
                                <Text style={[styles.price, { color: theme.error }]}>{item.price.toLocaleString('vi-VN')}₫</Text>
                                <Text style={[styles.rating, { color: theme.textSecondary }]}>⭐ {item.rating}</Text>
                            </View>
                            <View style={styles.soldRow}>
                                <Text style={[styles.sold, { color: theme.textSecondary }]}>Đã bán {item.sold}</Text>
                                <Text style={[styles.category, { color: theme.primary, borderColor: theme.primary }]}>{item.category}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                </Card>
            </Animated.View>
        </Swipeable>
    );
};

const styles = StyleSheet.create({
    card: {
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 160,
    },
    badge: {
        position: 'absolute',
        top: 8,
        left: 8
    },
    info: {
        padding: 10,
    },
    name: {
        fontSize: 13,
        height: 36,
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5
    },
    price: {
        fontSize: 15,
        fontWeight: 'bold',
    },
    rating: {
        fontSize: 12,
    },
    soldRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    sold: {
        fontSize: 11
    },
    category: {
        fontSize: 9,
        borderWidth: 0.5,
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 4
    },
    swipeActionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: 10,
        marginBottom: 15
    },
    actionBtn: {
        width: 50,
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        marginLeft: 5
    },
    actionText: {
        fontSize: 18
    }
});

// React.memo prevents unnecessary re-renders when FlatList/FlashList scrolls
export default memo(ProductCard);
