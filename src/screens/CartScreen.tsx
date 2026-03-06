import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useStore } from '../store/useStore';

const CartScreen = () => {
    const { cartCount } = useStore();

    return (
        <View style={styles.center}>
            <Text style={styles.text}>Cart Screen</Text>
            <Text style={{ marginTop: 10, fontSize: 16 }}>Khóa: {cartCount} sản phẩm</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { fontSize: 20, fontWeight: 'bold' }
});

export default CartScreen;
