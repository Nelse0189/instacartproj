import React, { PropsWithChildren } from 'react';
import { Text, View } from 'react-native';

export default function Badge({ children }: PropsWithChildren) {
  return (
    <View className="self-start rounded-full bg-muted px-2 py-1 border border-border">
      <Text className="text-[11px] text-muted-foreground">{children}</Text>
    </View>
  );
}
