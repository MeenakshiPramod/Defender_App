import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps, TextProps } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
    textClassName?: string;
    children: React.ReactNode;
}

export function Button({
    className = '',
    variant = 'default',
    size = 'default',
    textClassName = '',
    children,
    ...props
}: ButtonProps) {
    const baseClasses = 'flex-row items-center justify-center rounded-full font-medium';

    const variants = {
        default: 'bg-primary shadow-md shadow-primary/50',
        destructive: 'bg-destructive shadow-md shadow-destructive/50',
        outline: 'border-2 border-primary/20 bg-card',
        secondary: 'bg-secondary',
        ghost: 'bg-transparent',
        link: 'bg-transparent',
    };

    const sizes = {
        default: 'h-12 px-6',
        sm: 'h-10 px-4',
        lg: 'h-14 px-8',
        icon: 'h-12 w-12',
    };

    const textVariants = {
        default: 'text-primary-foreground',
        destructive: 'text-white',
        outline: 'text-foreground',
        secondary: 'text-secondary-foreground',
        ghost: 'text-foreground',
        link: 'text-primary underline',
    };

    const textSizes = {
        default: 'text-base font-semibold',
        sm: 'text-sm font-medium',
        lg: 'text-lg font-bold',
        icon: '',
    };

    return (
        <TouchableOpacity
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className} ${props.disabled ? 'opacity-50' : ''}`}
            activeOpacity={0.8}
            {...props}
        >
            {typeof children === 'string' ? (
                <Text className={`${textVariants[variant]} ${textSizes[size]} ${textClassName}`}>
                    {children}
                </Text>
            ) : (
                children
            )}
        </TouchableOpacity>
    );
}
