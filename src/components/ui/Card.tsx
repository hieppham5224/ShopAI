import React from 'react';
import { View, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
    children: React.ReactNode;
    variant?: 'default' | 'elevated' | 'outlined';
    noPadding?: boolean;
    className?: string;
}

const Card = ({ children, variant = 'default', noPadding = false, className = '', ...rest }: CardProps) => {

    const getVariantClasses = () => {
        switch (variant) {
            case 'elevated':
                return 'bg-card-light dark:bg-card-dark shadow-md shadow-black/10 dark:shadow-white/5 border border-transparent';
            case 'outlined':
                return 'bg-transparent border border-neutral-200 dark:border-neutral-700';
            case 'default':
            default:
                return 'bg-card-light dark:bg-card-dark border border-neutral-200 dark:border-neutral-700';
        }
    };

    const containerClasses = `rounded-xl ${noPadding ? 'p-0' : 'p-4'} ${getVariantClasses()} ${className}`;

    return (
        <View className={containerClasses} {...rest}>
            {children}
        </View>
    );
};

export default Card;
