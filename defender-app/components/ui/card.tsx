import React from 'react';
import { View, Text, ViewProps, TextProps } from 'react-native';

export function Card({ className, ...props }: ViewProps) {
    return (
        <View
            className={`rounded-3xl border border-border/40 bg-card shadow-sm ${className}`}
            style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.06,
                shadowRadius: 15,
                elevation: 4
            }}
            {...props}
        />
    );
}

export function CardHeader({ className, ...props }: ViewProps) {
    return <View className={`flex flex-col space-y-1 p-6 ${className}`} {...props} />;
}

export function CardTitle({ className, ...props }: TextProps) {
    return (
        <Text
            className={`text-2xl font-semibold leading-none tracking-tight text-card-foreground ${className}`}
            {...props}
        />
    );
}

export function CardDescription({ className, ...props }: TextProps) {
    return <Text className={`text-sm text-muted-foreground ${className}`} {...props} />;
}

export function CardContent({ className, ...props }: ViewProps) {
    return <View className={`p-6 pt-0 ${className}`} {...props} />;
}

export function CardFooter({ className, ...props }: ViewProps) {
    return <View className={`flex flex-row items-center p-6 pt-0 ${className}`} {...props} />;
}
