import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onRightIconPress?: () => void;
    className?: string; // Container className
    inputClassName?: string; // Inner TextInput className
    labelClassName?: string;
}

const Input = ({
    label,
    error,
    helperText,
    leftIcon,
    rightIcon,
    onRightIconPress,
    className = '',
    inputClassName = '',
    labelClassName = '',
    ...rest
}: InputProps) => {
    const [isFocused, setIsFocused] = useState(false);

    // Dynamic base classes
    const wrapperBase = "flex-row items-center border rounded-lg px-3 bg-bg-light dark:bg-bg-dark";
    const wrapperDefault = "border-neutral-200 dark:border-neutral-700";
    const wrapperFocused = "border-primary dark:border-primary bg-card-light dark:bg-card-dark";
    const wrapperError = "border-error bg-error/10";

    const currentWrapperStateClass = error ? wrapperError : (isFocused ? wrapperFocused : wrapperDefault);
    const wrapperClasses = `${wrapperBase} ${currentWrapperStateClass}`;

    return (
        <View className={`w-full mb-4 ${className}`}>
            {label && (
                <Text className={`text-sm font-medium mb-1.5 text-black dark:text-white ${labelClassName}`}>
                    {label}
                </Text>
            )}

            <View className={wrapperClasses}>
                {leftIcon && <View className="mr-2.5">{leftIcon}</View>}

                <TextInput
                    className={`flex-1 h-12 text-base text-black dark:text-white ${inputClassName}`}
                    placeholderTextColor="#9ca3af" // neutral-400
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...rest}
                />

                {rightIcon && (
                    <TouchableOpacity
                        onPress={onRightIconPress}
                        disabled={!onRightIconPress}
                        className="ml-2.5"
                    >
                        {rightIcon}
                    </TouchableOpacity>
                )}
            </View>

            {error ? (
                <Text className="text-xs mt-1 text-error">{error}</Text>
            ) : helperText ? (
                <Text className="text-xs mt-1 text-neutral-500">{helperText}</Text>
            ) : null}
        </View>
    );
};

export default Input;
