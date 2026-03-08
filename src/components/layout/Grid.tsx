import React from 'react';
import { View, ViewProps } from 'react-native';

interface GridProps extends ViewProps {
    children: React.ReactNode;
    cols?: 1 | 2 | 3 | 4;
    gap?: number;
    className?: string;
}

const Grid = ({ children, cols = 2, gap = 4, className = '', ...rest }: GridProps) => {

    // Simulating Grid with Flex Wrap
    // NativeWind grid support exists but flex wrap is heavily reliable cross-platform.
    const gapClass = `gap-${gap}`;

    // Using string replacement or mapped flex basis classes to simulate column span
    const containerClasses = `flex-row flex-wrap ${gapClass} ${className}`;

    // Note: To make children evenly span, children should ideally have widths like `w-[48%]` for 2 cols,
    // but relying on flex-grow and proper percentages is Standard RN workflow.
    // For NativeWind v4, if we define actual grid classes: class "grid grid-cols-2 gap-4"
    // NativeWind converts them to Flexbox internally anyway. Let's use the explicit classes.
    const strictGridClasses = `flex-row flex-wrap ${gapClass} ${className}`;

    return (
        <View className={strictGridClasses} {...rest}>
            {React.Children.map(children, (child) => {
                if (!React.isValidElement(child)) return null;

                // Simple width approximation based on cols and assuming normal phone width
                // In a true NativeWind v4 setup, one could pass `w-1/2` to the child directly.
                // Here we wrap it in a calculated view to enforce columns.
                const pct = cols === 1 ? '100%' : cols === 2 ? '48%' : cols === 3 ? '31%' : '23%';

                return (
                    <View style={{ width: pct }}>
                        {child}
                    </View>
                );
            })}
        </View>
    );
};

export default Grid;
