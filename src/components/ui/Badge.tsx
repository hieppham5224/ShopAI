import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/colors';

interface BadgeProps {
    content: string | number;
    color?: string;
    textColor?: string;
    style?: ViewStyle;
}

const Badge = ({ content, color = Colors.error, textColor = Colors.white, style }: BadgeProps) => {
    return (
        <View style={[styles.container, { backgroundColor: color }, style]}>
            <Text style={[styles.text, { color: textColor }]}>{content}</Text>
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
