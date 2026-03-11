import React, { PropsWithChildren } from 'react';
import { View, Text, ViewProps } from 'react-native';

export function Card({ children, className, ...rest }: PropsWithChildren<ViewProps & { className?: string }>) {
  return (
    <View className={`rounded-lg bg-card border border-border ${className ?? ''}`} {...rest}>
      {children}
    </View>
  );
}

export function CardHeader({ children }: PropsWithChildren) {
  return <View className="px-4 pt-4">{children}</View>;
}

export function CardTitle({ children }: PropsWithChildren) {
  return <Text className="text-white text-xl font-semibold">{children}</Text>;
}

export function CardContent({ children }: PropsWithChildren) {
  return <View className="px-4 pb-4 gap-3">{children}</View>;
}

export default Card;
