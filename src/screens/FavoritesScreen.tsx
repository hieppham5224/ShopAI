import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useStore } from '../store/useStore';

const FavoritesScreen = () => {
    const { theme, t } = useStore();

    return (
        <View style={[styles.center, { backgroundColor: theme.background }]}>
            <Text style={[styles.text, { color: theme.text }]}>{t('favorites')} Screen Placeholder</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 20, fontWeight: 'bold' }
});

export default FavoritesScreen;
