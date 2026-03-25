import React from 'react';
import { View, Text, ViewProps } from 'react-native';

interface BadgeProps extends ViewProps {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
    textClassName?: string;
    children: React.ReactNode;
}

export function Badge({ children, variant = 'default', className = '', textClassName = '', ...props }: BadgeProps) {
    const variants = {
        default: 'border-transparent bg-primary',
        secondary: 'border-transparent bg-secondary',
        destructive: 'border-transparent bg-red-500',
        outline: 'border-border',
    };

    const textVariants = {
        default: 'text-primary-foreground',
        secondary: 'text-secondary-foreground',
        destructive: 'text-white',
        outline: 'text-foreground',
    };

    return (
        <View
            className={`inline-flex flex-row items-center rounded-full border px-2.5 py-0.5 ${variants[variant]} ${className}`}
            {...props}
        >
            <Text className={`text-xs font-bold leading-tight ${textVariants[variant]} ${textClassName}`}>
                {children}
            </Text>
        </View>
    );
}
