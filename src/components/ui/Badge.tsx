import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useStore } from '../../store/useStore';

interface BadgeProps {
    content: string | number;
    color?: string;
    textColor?: string;
    style?: ViewStyle;
}

const Badge = ({ content, color, textColor, style }: BadgeProps) => {
    const { theme } = useStore();
    return (
        <View style={[styles.container, { backgroundColor: color || theme.error }, style]}>
            <Text style={[styles.text, { color: textColor || '#FFF' }]}>{content}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        paddingHorizontal: 6,
        paddingVertical: 2,
        minWidth: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 10,
        fontWeight: 'bold',
    },
});

export default Badge;
