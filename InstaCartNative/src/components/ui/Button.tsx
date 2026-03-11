import React, { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'default' | 'secondary' | 'outline';
  className?: string;
  icon?: ReactNode;
};

export function Button({ title, onPress, disabled, variant = 'default', className, icon }: ButtonProps) {
  const base = 'rounded-md px-4 py-3 items-center justify-center';
  const variants: Record<typeof variant, string> = {
    default: 'bg-primary',
    secondary: 'bg-secondary',
    outline: 'bg-transparent border border-border',
  } as any;

  const textColor = variant === 'outline' ? 'text-muted-foreground' : 'text-white';

  return (
    <Pressable
      accessibilityRole="button"
      className={`${base} ${variants[variant]} ${disabled ? 'opacity-50' : ''} ${className ?? ''}`}
      onPress={onPress}
      disabled={disabled}
    >
      <View className="flex-row items-center gap-2">
        {icon}
        <Text className={`font-semibold ${textColor}`}>{title}</Text>
      </View>
    </Pressable>
  );
}

export default Button;
