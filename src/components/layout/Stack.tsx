import React from 'react';
import { View, ViewProps } from 'react-native';

interface StackProps extends ViewProps {
    children: React.ReactNode;
    direction?: 'row' | 'col';
    spacing?: number; // Representing Tailwind's spacing scale (e.g., 2, 4, 6)
    className?: string;
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'between' | 'around';
}

const Stack = ({
    children,
    direction = 'col',
    spacing = 4,
    className = '',
    align = 'stretch',
    justify = 'start',
    ...rest
}: StackProps) => {

    const getDirectionClass = () => (direction === 'row' ? 'flex-row' : 'flex-col');

    // In React Native using NativeWind, mapping static spacing utilities is safer
    // Or we simply use standard gaps: gap-1, gap-2, gap-4...
    // gap utilities work natively in RN >= 0.71
    const getSpacingClass = () => `gap-${spacing}`;

    const getAlignClass = () => {
        switch (align) {
            case 'start': return 'items-start';
            case 'center': return 'items-center';
            case 'end': return 'items-end';
            case 'stretch':
            default: return 'items-stretch';
        }
    };

    const getJustifyClass = () => {
        switch (justify) {
            case 'center': return 'justify-center';
            case 'end': return 'justify-end';
            case 'between': return 'justify-between';
            case 'around': return 'justify-around';
            case 'start':
            default: return 'justify-start';
        }
    };

    const containerClasses = `flex ${getDirectionClass()} ${getSpacingClass()} ${getAlignClass()} ${getJustifyClass()} ${className}`;

    return (
        <View className={containerClasses} {...rest}>
            {children}
        </View>
    );
};

export default Stack;
