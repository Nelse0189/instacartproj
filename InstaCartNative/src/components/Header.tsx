import React from 'react';
import { View, Text } from 'react-native';
import { ShoppingCart } from 'lucide-react-native';

export default function Header() {
  return (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-border bg-card">
      <View className="flex-row items-center gap-3">
        <ShoppingCart color="#7c3aed" size={22} />
        <View>
          <Text className="text-white text-lg font-semibold">Smart Grocery</Text>
          <Text className="text-muted-foreground text-xs">AI‑planned, nutrition‑aware</Text>
        </View>
      </View>
      <View />
    </View>
  );
}
