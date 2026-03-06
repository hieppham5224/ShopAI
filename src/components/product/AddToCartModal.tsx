import React, { useEffect, useRef } from 'react';
import { View, Text, Modal, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, Animated, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors } from '../../constants/colors';
import VariantSelector from './VariantSelector';

interface Props {
  visible: boolean;
  productName: string;
  onClose: () => void;
  onConfirm: () => void;
  sizes: string[];
  colors: string[];
  outOfStockSizes?: string[];
  outOfStockColors?: string[];
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  setSize: (s: string) => void;
  setColor: (c: string) => void;
  setQty: (q: number) => void;
}

const AddToCartModal = ({
  visible, onClose, onConfirm, productName,
  sizes, colors, outOfStockSizes, outOfStockColors, selectedSize, selectedColor, quantity,
  setSize, setColor, setQty
}: Props) => {
  const slideAnim = useRef(new Animated.Value(300)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 8,
          useNativeDriver: true,
        })
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 400,
          duration: 250,
          useNativeDriver: true,
        })
      ]).start();
    }
  }, [visible, slideAnim, opacityAnim]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 400,
        duration: 250,
        useNativeDriver: true,
      })
    ]).start(() => onClose());
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      onRequestClose={handleClose}
      animationType="none" // Custom animation
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <TouchableWithoutFeedback onPress={handleClose}>
          <Animated.View style={[styles.overlay, { opacity: opacityAnim }]}>
            <TouchableWithoutFeedback>
              <Animated.View style={[styles.sheet, { transform: [{ translateY: slideAnim }] }]}>

                {/* Handle for drag indicator */}
                <View style={styles.handleIndicator} />

                <View style={styles.header}>
                  <Text style={styles.title}>Thêm vào giỏ hàng</Text>
                  <TouchableOpacity onPress={handleClose} accessibilityRole="button" accessibilityLabel="Đóng modal">
                    <Text style={styles.close}>✕</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.productName}>{productName}</Text>

                <VariantSelector
                  sizes={sizes}
                  colors={colors}
                  outOfStockSizes={outOfStockSizes}
                  outOfStockColors={outOfStockColors}
                  selectedSize={selectedSize}
                  selectedColor={selectedColor}
                  quantity={quantity}
                  onSizeChange={setSize}
                  onColorChange={setColor}
                  onQuantityChange={setQty}
                />

                <TouchableOpacity
                  style={styles.confirmButton}
                  onPress={onConfirm}
                  accessibilityRole="button"
                  accessibilityLabel="Xác nhận thêm vào giỏ hàng"
                >
                  <Text style={styles.confirmText}>Xác nhận - {(quantity * 1299000).toLocaleString('vi-VN')}₫</Text>
                </TouchableOpacity>
              </Animated.View>
            </TouchableWithoutFeedback>
          </Animated.View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  keyboardView: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: Colors.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '90%' },
  handleIndicator: { width: 40, height: 5, backgroundColor: '#DDDDDD', borderRadius: 3, alignSelf: 'center', marginBottom: 15 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  title: { fontSize: 20, fontWeight: 'bold', color: Colors.text },
  close: { fontSize: 24, color: Colors.textSecondary, paddingHorizontal: 10 },
  productName: { fontSize: 16, marginBottom: 10, color: Colors.primary, fontWeight: '500' },
  confirmButton: { backgroundColor: Colors.primary, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  confirmText: { color: Colors.white, fontWeight: 'bold', fontSize: 16 },
});

export default AddToCartModal;