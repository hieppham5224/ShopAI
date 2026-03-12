import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    interpolate,
    Extrapolation
} from 'react-native-reanimated';
import { useStore } from '../../store/useStore';

interface SkeletonProps {
    width?: number | string;
    height?: number | string;
    style?: any;
    borderRadius?: number;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const Skeleton = ({ width = '100%', height = 20, style, borderRadius = 4 }: SkeletonProps) => {
    const { theme } = useStore();
    const shimmerValue = useSharedValue(0);

    useEffect(() => {
        shimmerValue.value = withRepeat(
            withTiming(1, { duration: 1500 }),
            -1, // infinite
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        const translateX = interpolate(
            shimmerValue.value,
            [0, 1],
            [-SCREEN_WIDTH, SCREEN_WIDTH],
            Extrapolation.CLAMP
        );
        return {
            transform: [{ translateX }]
        };
    });

    return (
        <View style={[
            styles.container,
            { backgroundColor: theme.border, width, height, borderRadius },
            style
        ]}>
            <Animated.View style={[
                styles.shimmer,
                { backgroundColor: theme.card, opacity: 0.5 },
                animatedStyle
            ]} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    shimmer: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    }
});

export default Skeleton;
