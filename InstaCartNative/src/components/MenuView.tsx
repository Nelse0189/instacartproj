import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import Separator from './ui/Separator';
import { Zap } from 'lucide-react-native';

type MacroBadgeProps = {
  label: string;
  value: number;
  color: string;
};

const MacroBadge: React.FC<MacroBadgeProps> = ({ label, value, color }) => (
  <View style={{ backgroundColor: color }} className="rounded-full px-3 py-1 flex-row items-center gap-1">
    <Text className="text-white font-semibold text-xs">{label}</Text>
    <Text className="text-white text-xs">{value}g</Text>
  </View>
);

type Meal = {
  name: string;
  calories: number;
  macros: {
    proteinGrams: number;
    carbsGrams: number;
    fatsGrams: number;
  };
};

type MenuItem = {
  day: string;
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
};

type ShoppingListItem = {
  item: string;
  quantity: number | string;
};

type MenuViewProps = {
  weeklyMenu: MenuItem[];
  shoppingList: ShoppingListItem[];
};

const MealDetail: React.FC<{ mealType: string; meal: Meal }> = ({ mealType, meal }) => (
  <View className="mb-3">
    <Text className="text-white font-bold text-base mb-2">{mealType}</Text>
    <View className="bg-muted p-3 rounded-lg gap-3">
      <Text className="text-white font-semibold">{meal.name}</Text>
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center gap-1">
          <Zap size={14} color="#facc15" />
          <Text className="text-yellow-400 font-semibold">{meal.calories} kcal</Text>
        </View>
        <View className="flex-row gap-2">
          <MacroBadge label="P" value={meal.macros.proteinGrams} color="#34d399" />
          <MacroBadge label="C" value={meal.macros.carbsGrams} color="#60a5fa" />
          <MacroBadge label="F" value={meal.macros.fatsGrams} color="#f87171" />
        </View>
      </View>
    </View>
  </View>
);

const MenuView: React.FC<MenuViewProps> = ({ weeklyMenu, shoppingList }) => {
  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <View className="mb-4">
      <Text className="text-lg font-semibold text-primary mb-3">{item.day}</Text>
      <View className="gap-2 pl-2 border-l-2 border-border ml-1">
        <MealDetail mealType="Breakfast" meal={item.breakfast} />
        <MealDetail mealType="Lunch" meal={item.lunch} />
        <MealDetail mealType="Dinner" meal={item.dinner} />
      </View>
    </View>
  );

  const renderShoppingListItem = ({ item }: { item: ShoppingListItem }) => (
    <View className="flex-row justify-between items-center py-2">
      <Text className="text-white text-base">{item.item}</Text>
      <Text className="text-muted-foreground text-base">{item.quantity}</Text>
    </View>
  );

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Your AI-Generated Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <Text className="text-xl font-bold text-white mb-3">Weekly Menu</Text>
        <FlatList
          data={weeklyMenu}
          renderItem={renderMenuItem}
          keyExtractor={(item) => item.day}
          scrollEnabled={false}
        />
        <Separator className="my-4" />
        <Text className="text-xl font-bold text-white mb-3">Shopping List</Text>
        <FlatList
          data={shoppingList}
          renderItem={renderShoppingListItem}
          keyExtractor={(item) => item.item}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View className="h-px bg-border" />}
        />
      </CardContent>
    </Card>
  );
};

export default MenuView;
