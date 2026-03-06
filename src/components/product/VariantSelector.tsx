import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Platform } from 'react-native';
import { Colors } from '../../constants/colors';

interface Props {
  sizes: string[];
  colors: string[];
  outOfStockSizes?: string[];
  outOfStockColors?: string[];
  selectedSize: string;
  selectedColor: string;
  quantity: number;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
  onQuantityChange: (qty: number) => void;
}

const VariantSelector = ({
  sizes, colors, outOfStockSizes = [], outOfStockColors = [], selectedSize, selectedColor, quantity,
  onSizeChange, onColorChange, onQuantityChange
}: Props) => {

  const handleQuantityTextChange = (text: string) => {
    let num = parseInt(text.replace(/[^0-9]/g, ''), 10);
    if (isNaN(num)) num = 1;
    onQuantityChange(num);
  };

  const handleQuantityBlur = () => {
    if (quantity < 1) onQuantityChange(1);
    if (quantity > 10) onQuantityChange(10);
  };

  return (
    <View style={styles.container}>
      {/* Size Selector */}
      <Text style={styles.label}>Chọn kích thước:</Text>
      <View style={styles.row}>
        {sizes.map(size => {
          const isSelected = selectedSize === size;
          const isOut = outOfStockSizes.includes(size);

          return (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeBox,
                isSelected && styles.selectedSizeBox,
                isOut && styles.outOfStockBox
              ]}
              onPress={() => !isOut && onSizeChange(size)}
              disabled={isOut}
              accessibilityRole="button"
              accessibilityLabel={`Kích thước ${size}`}
              accessibilityHint={isOut ? 'Đã hết hàng' : isSelected ? 'Đang được chọn' : 'Nhấn để chọn kích thước này'}
              accessibilityState={{ selected: isSelected, disabled: isOut }}
            >
              <Text style={[
                styles.sizeText,
                isSelected && styles.selectedSizeText,
                isOut && styles.outOfStockText
              ]}>{size}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Color Selector */}
      <Text style={styles.label}>Chọn màu sắc:</Text>
      <View style={styles.row}>
        {colors.map(color => {
          const isSelected = selectedColor === color;
          const isOut = outOfStockColors.includes(color);

          return (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorCircle,
                { backgroundColor: color },
                isSelected && styles.selectedColorCircle,
                isOut && styles.outOfStockColorCircle
              ]}
              onPress={() => !isOut && onColorChange(color)}
              disabled={isOut}
              accessibilityRole="button"
              accessibilityLabel={`Màu sắc ${color}`}
              accessibilityHint={isOut ? 'Đã hết hàng' : isSelected ? 'Đang được chọn' : 'Nhấn để chọn màu này'}
              accessibilityState={{ selected: isSelected, disabled: isOut }}
            >
              {isOut && <View style={styles.diagonalLine} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Quantity Selector */}
      <Text style={styles.label}>Số lượng:</Text>
      <View style={styles.qtyContainer}>
        <TouchableOpacity
          style={[styles.qtyButton, quantity <= 1 && styles.qtyButtonDisabled]}
          onPress={() => onQuantityChange(Math.max(1, quantity - 1))}
          disabled={quantity <= 1}
          accessibilityLabel="Giảm số lượng"
          accessibilityRole="button"
        >
          <Text style={styles.qtyButtonText}>-</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.qtyInput}
          value={quantity.toString()}
          onChangeText={handleQuantityTextChange}
          onBlur={handleQuantityBlur}
          keyboardType="number-pad"
          accessibilityLabel="Nhập số lượng"
        />

        <TouchableOpacity
          style={[styles.qtyButton, quantity >= 10 && styles.qtyButtonDisabled]}
          onPress={() => onQuantityChange(Math.min(10, quantity + 1))}
          disabled={quantity >= 10}
          accessibilityLabel="Tăng số lượng"
          accessibilityRole="button"
        >
          <Text style={styles.qtyButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: Colors.white, borderTopWidth: 1, borderColor: Colors.border },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10, marginTop: 10, color: Colors.text },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  sizeBox: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center', marginRight: 15, marginBottom: 10 },
  selectedSizeBox: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  outOfStockBox: { backgroundColor: '#f5f5f5', borderColor: '#e0e0e0' },
  sizeText: { color: Colors.text, fontSize: 16 },
  selectedSizeText: { color: Colors.white, fontWeight: 'bold' },
  outOfStockText: { color: '#bbb', textDecorationLine: 'line-through' },
  colorCircle: { width: 40, height: 40, borderRadius: 20, marginRight: 15, marginBottom: 10, borderWidth: 1, borderColor: '#ddd', overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  selectedColorCircle: { borderWidth: 3, borderColor: Colors.primary },
  outOfStockColorCircle: { opacity: 0.4 },
  diagonalLine: { position: 'absolute', width: 50, height: 2, backgroundColor: 'red', transform: [{ rotate: '45deg' }] },
  qtyContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  qtyButton: { width: 44, height: 44, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  qtyButtonDisabled: { opacity: 0.5 },
  qtyButtonText: { fontSize: 22, fontWeight: '400', color: Colors.text },
  qtyInput: { width: 60, height: 44, textAlign: 'center', fontSize: 18, fontWeight: 'bold', color: Colors.text, marginHorizontal: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
});

export default VariantSelector;