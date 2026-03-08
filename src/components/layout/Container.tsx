import React from 'react';
import { View, ViewProps } from 'react-native';

interface ContainerProps extends ViewProps {
    children: React.ReactNode;
    className?: string;
    fluid?: boolean;
}

const Container = ({ children, className = '', fluid = false, ...rest }: ContainerProps) => {
    // A standard container might center itself and have a max width on larger screens,
    // and padding on smaller screens. 
    // In React Native, max-width works with web/tablets but typically mobile uses padding.
    const containerClasses = `flex-1 ${fluid ? 'px-0' : 'px-4 sm:px-6 md:px-8 w-full max-w-7xl mx-auto'} ${className}`;

    return (
        <View className={containerClasses} {...rest}>
            {children}
        </View>
    );
};

export default Container;
