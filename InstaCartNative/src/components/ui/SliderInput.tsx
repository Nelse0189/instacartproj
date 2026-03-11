import React from 'react';
import { View, Text } from 'react-native';
import Slider from '@react-native-community/slider';
import Label from './Label';

type SliderInputProps = {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
};

export function SliderInput({ label, value, onValueChange, min, max, step, suffix }: SliderInputProps) {
  return (
    <View className="gap-2">
      <View className="flex-row justify-between items-center">
        <Label>{label}</Label>
        <Text className="text-white font-semibold">
          {value}
          {suffix}
        </Text>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onValueChange}
        minimumTrackTintColor="#7c3aed"
        maximumTrackTintColor="#232634"
        thumbTintColor="#7c3aed"
      />
    </View>
  );
}
