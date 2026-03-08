import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, TouchableOpacityProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    loading?: boolean;
    icon?: React.ReactNode;
    className?: string;
    textClassName?: string;
}

const Button = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    loading = false,
    disabled = false,
    icon,
    className = '',
    textClassName = '',
    ...rest
}: ButtonProps) => {

    const getVariantClasses = () => {
        switch (variant) {
            case 'secondary':
                return 'bg-bg-light dark:bg-bg-dark border border-neutral-200 dark:border-neutral-700';
            case 'outline':
                return 'bg-transparent border border-primary';
            case 'danger':
                return 'bg-error border-0';
            case 'ghost':
                return 'bg-transparent border-0';
            case 'primary':
            default:
                return 'bg-primary border-0';
        }
    };

    const getTextVariantClasses = () => {
        switch (variant) {
            case 'secondary':
                return 'text-black dark:text-white';
            case 'outline':
            case 'ghost':
                return 'text-primary';
            case 'danger':
            case 'primary':
            default:
                return 'text-white';
        }
    };

    const getSizeClasses = () => {
        switch (size) {
            case 'small':
                return 'px-4 py-2';
            case 'large':
                return 'px-8 py-4';
            case 'medium':
            default:
                return 'px-6 py-3';
        }
    };

    const getTextSizeClasses = () => {
        switch (size) {
            case 'small':
                return 'text-sm';
            case 'large':
                return 'text-lg';
            case 'medium':
            default:
                return 'text-base';
        }
    };

    const baseContainerClasses = 'flex-row items-center justify-center rounded-lg';
    const containerClasses = `${baseContainerClasses} ${getVariantClasses()} ${getSizeClasses()} ${disabled ? 'opacity-60' : ''} ${className}`;

    const baseTextClasses = 'font-semibold text-center';
    const textClasses = `${baseTextClasses} ${getTextVariantClasses()} ${getTextSizeClasses()} ${textClassName}`;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPress}
            disabled={disabled || loading}
            className={containerClasses}
            {...rest}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'outline' || variant === 'secondary' || variant === 'ghost' ? '#6366f1' : '#FFFFFF'} />
            ) : (
                <View className="flex-row items-center justify-center">
                    {icon && <View className="mr-2">{icon}</View>}
                    <Text className={textClasses}>{title}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

export default Button;
