import React from 'react';
import { Image, View, Text, StyleSheet, ViewStyle, ImageStyle, StyleProp } from 'react-native';
import { Colors } from '../../constants/colors';

interface AvatarProps {
    uri?: string;
    name?: string;
    size?: number;
    style?: StyleProp<ViewStyle | ImageStyle>;
}

const Avatar = ({ uri, name, size = 40, style }: AvatarProps) => {
    const getInitials = (n: string) => {
        return n.substring(0, 1).toUpperCase();
    };

    if (uri) {
        return (
            <Image
                source={{ uri }}
                style={[
                    styles.image,
                    { width: size, height: size, borderRadius: size / 2 },
                    style as StyleProp<ImageStyle>,
                ]}
            />
        );
    }

    // Fallback to initials if no image
    return (
        <View
            style={[
                styles.fallbackContainer,
                { width: size, height: size, borderRadius: size / 2 },
                style as StyleProp<ViewStyle>,
            ]}
        >
            <Text style={[styles.fallbackText, { fontSize: size / 2.5 }]}>
                {name ? getInitials(name) : '?'}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    image: {
        backgroundColor: '#eee',
        overflow: 'hidden'
    },
    fallbackContainer: {
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fallbackText: {
        color: Colors.white,
        fontWeight: 'bold',
    },
});

export default Avatar;
