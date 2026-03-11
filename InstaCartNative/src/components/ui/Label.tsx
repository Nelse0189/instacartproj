import React, { PropsWithChildren } from 'react';
import { Text } from 'react-native';

export default function Label({ children }: PropsWithChildren) {
  return <Text className="text-sm text-white font-medium">{children}</Text>;
}
