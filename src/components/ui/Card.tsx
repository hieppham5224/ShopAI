import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useStore } from '../../store/useStore';

interface CardProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    noPadding?: boolean;
}

const Card = ({ children, style, noPadding = false }: CardProps) => {
    const { theme } = useStore();

    return (
        <View style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
            noPadding ? { padding: 0 } : null,
            style
        ]}>
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
    },
});

export default Card;
