import React from 'react';
import { View, Text } from 'react-native';
import { SliderInput } from './ui/SliderInput';

export type Budgets = {
  caloriesPerDay?: number;
  proteinGramsPerDay?: number;
  carbsGramsPerDay?: number;
  fatsGramsPerDay?: number;
  monetaryPerWeek?: number;
};

type Props = {
  value: Budgets;
  onChange: (next: Budgets) => void;
};

export default function MacroBudget({ value, onChange }: Props) {
  const update = (k: keyof Budgets, v: number) => {
    onChange({ ...value, [k]: v });
  };

  return (
    <View className="gap-4">
      <Text className="text-white font-semibold">Daily Targets</Text>
      <SliderInput
        label="Calories (kcal)"
        min={1000}
        max={5000}
        step={50}
        value={value.caloriesPerDay ?? 2300}
        onValueChange={(v) => update('caloriesPerDay', v)}
      />
      <SliderInput
        label="Protein (g)"
        min={20}
        max={300}
        step={5}
        value={value.proteinGramsPerDay ?? 140}
        onValueChange={(v) => update('proteinGramsPerDay', v)}
      />
      <SliderInput
        label="Carbs (g)"
        min={20}
        max={500}
        step={10}
        value={value.carbsGramsPerDay ?? 250}
        onValueChange={(v) => update('carbsGramsPerDay', v)}
      />
      <SliderInput
        label="Fats (g)"
        min={10}
        max={200}
        step={5}
        value={value.fatsGramsPerDay ?? 70}
        onValueChange={(v) => update('fatsGramsPerDay', v)}
      />

      <Text className="text-white font-semibold mt-2">Budget</Text>
      <SliderInput
        label="Monetary (per week)"
        min={25}
        max={1000}
        step={5}
        value={value.monetaryPerWeek ?? 150}
        onValueChange={(v) => update('monetaryPerWeek', v)}
        suffix=" USD"
      />
    </View>
  );
}
