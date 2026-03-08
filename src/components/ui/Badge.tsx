import React from 'react';
import { View, Text, ViewProps } from 'react-native';

interface BadgeProps extends ViewProps {
    content: string | number;
    variant?: 'default' | 'success' | 'error' | 'warning';
    className?: string;
    textClassName?: string;
}

const Badge = ({ content, variant = 'error', className = '', textClassName = '', ...rest }: BadgeProps) => {

    const getVariantClasses = () => {
        switch (variant) {
            case 'success': return 'bg-success';
            case 'warning': return 'bg-warning';
            case 'default': return 'bg-primary';
            case 'error':
            default: return 'bg-error';
        }
    };

    const containerClasses = `rounded-full px-1.5 py-0.5 min-w-[20px] justify-center items-center ${getVariantClasses()} ${className}`;
    const compoundTextClasses = `text-[10px] font-bold text-white ${textClassName}`;

    return (
        <View className={containerClasses} {...rest}>
            <Text className={compoundTextClasses}>{content}</Text>
        </View>
    );
};

export default Badge;
