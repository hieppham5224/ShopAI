import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

interface TextProps extends RNTextProps {
    variant?: 'heading1' | 'heading2' | 'heading3' | 'body' | 'caption';
    color?: 'primary' | 'secondary' | 'neutral' | 'success' | 'error' | 'warning' | 'info' | 'default';
    weight?: 'normal' | 'medium' | 'semibold' | 'bold';
    className?: string;
}

const Text = ({
    variant = 'body',
    color = 'default',
    weight = 'normal',
    className = '',
    children,
    ...props
}: TextProps) => {

    const getVariantClasses = () => {
        switch (variant) {
            case 'heading1': return 'text-3xl leading-10';
            case 'heading2': return 'text-2xl leading-8';
            case 'heading3': return 'text-xl leading-7';
            case 'caption': return 'text-xs leading-4';
            case 'body':
            default: return 'text-base leading-6';
        }
    };

    const getColorClasses = () => {
        switch (color) {
            case 'primary': return 'text-primary';
            case 'secondary': return 'text-secondary';
            case 'neutral': return 'text-neutral-500';
            case 'success': return 'text-success';
            case 'error': return 'text-error';
            case 'warning': return 'text-warning';
            case 'info': return 'text-info';
            case 'default':
            default: return 'text-black dark:text-white';
        }
    };

    const getWeightClasses = () => {
        switch (weight) {
            case 'medium': return 'font-medium';
            case 'semibold': return 'font-semibold';
            case 'bold': return 'font-bold';
            case 'normal':
            default: return 'font-normal';
        }
    };

    const combinedClasses = `${getVariantClasses()} ${getColorClasses()} ${getWeightClasses()} ${className}`.trim();

    return (
        <RNText className={combinedClasses} {...props}>
            {children}
        </RNText>
    );
};

export default Text;
