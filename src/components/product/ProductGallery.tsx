import React, { useState } from 'react';
import { View, Image, ScrollView, StyleSheet, Dimensions, ActivityIndicator, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { Colors } from '../../constants/colors';

const { width } = Dimensions.get('window');

interface Props {
  images: string[];
}

const ProductGallery = ({ images }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadingStates, setLoadingStates] = useState<{ [key: number]: boolean }>({});
  const [errorStates, setErrorStates] = useState<{ [key: number]: boolean }>({});

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    if (roundIndex !== activeIndex) {
      setActiveIndex(roundIndex);
    }
  };

  const handleLoadStart = (index: number) => {
    setLoadingStates(prev => ({ ...prev, [index]: true }));
  };

  const handleLoadEnd = (index: number) => {
    setLoadingStates(prev => ({ ...prev, [index]: false }));
  };

  const handleError = (index: number) => {
    setErrorStates(prev => ({ ...prev, [index]: true }));
    setLoadingStates(prev => ({ ...prev, [index]: false }));
  };

  const FALLBACK_IMAGE = 'https://via.placeholder.com/800x800.png?text=Image+Not+Found';

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        maximumZoomScale={3} // Zoom for iOS
        minimumZoomScale={1}
        bouncesZoom={true}
      >
        {images.map((img, index) => {
          const isError = errorStates[index];
          const isLoading = loadingStates[index] ?? true;

          return (
            <View key={index} style={styles.imageContainer}>
              {isLoading && !isError && <ActivityIndicator style={styles.loader} color={Colors.primary} size="large" />}
              <Image
                source={{ uri: isError ? FALLBACK_IMAGE : img }}
                style={styles.image}
                resizeMode="cover"
                onLoadStart={() => handleLoadStart(index)}
                onLoadEnd={() => handleLoadEnd(index)}
                onError={() => handleError(index)}
              />
            </View>
          );
        })}
      </ScrollView>

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {images.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === activeIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 400, position: 'relative', backgroundColor: '#f9f9f9' },
  imageContainer: { width: width, height: 400, justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: '100%' },
  loader: { position: 'absolute', zIndex: 1 },
  pagination: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  dot: { height: 8, width: 8, borderRadius: 4, marginHorizontal: 4 },
  activeDot: { backgroundColor: '#fff', width: 20 }, // Mở rộng dot hiện hành
  inactiveDot: { backgroundColor: 'rgba(255,255,255,0.5)' },
});

export default ProductGallery;