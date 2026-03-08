import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { useStore } from '../../store/useStore';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
    size?: 'small' | 'medium' | 'large';
    loading?: boolean;
    disabled?: boolean;
    icon?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}

const Button = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    icon,
    style,
    textStyle,
}: ButtonProps) => {
    const { theme } = useStore();

    // Styles based on variant
    const getVariantStyles = () => {
        switch (variant) {
            case 'secondary':
                return { bg: theme.background, text: theme.text, border: theme.border, borderWidth: 1 };
            case 'outline':
                return { bg: 'transparent', text: theme.primary, border: theme.primary, borderWidth: 1 };
            case 'danger':
                return { bg: theme.error, text: '#FFF', border: theme.error, borderWidth: 0 };
            case 'primary':
            default:
                return { bg: theme.primary, text: '#FFF', border: theme.primary, borderWidth: 0 };
        }
    };

    // Styles based on size
    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { paddingVertical: 8, paddingHorizontal: 16, fontSize: 14 };
            case 'large':
                return { paddingVertical: 18, paddingHorizontal: 32, fontSize: 18 };
            case 'medium':
            default:
                return { paddingVertical: 14, paddingHorizontal: 24, fontSize: 16 };
        }
    };

    const vStyles = getVariantStyles();
    const sStyles = getSizeStyles();

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                {
                    backgroundColor: vStyles.bg,
                    borderColor: vStyles.border,
                    borderWidth: vStyles.borderWidth,
                    paddingVertical: sStyles.paddingVertical,
                    paddingHorizontal: sStyles.paddingHorizontal,
                    opacity: disabled ? 0.6 : 1,
                },
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={vStyles.text} />
            ) : (
                <View style={styles.contentContainer}>
                    {icon && <View style={styles.iconContainer}>{icon}</View>}
                    <Text
                        style={[
                            styles.text,
                            { color: vStyles.text, fontSize: sStyles.fontSize },
                            textStyle,
                        ]}
                    >
                        {title}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '600',
    },
    iconContainer: {
        marginRight: 8,
    },
});

export default Button;
