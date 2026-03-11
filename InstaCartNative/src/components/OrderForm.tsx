import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native';
import { createOrder } from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import MacroBudget, { Budgets } from './MacroBudget';
import Header from './Header';
import { ArrowRight } from 'lucide-react-native';
import Label from './ui/Label';
import Separator from './ui/Separator';
import Badge from './ui/Badge';
import MenuView from './MenuView';

const OrderForm: React.FC = () => {
  const [query, setQuery] = useState('');
  const [budgets, setBudgets] = useState<Budgets>({
    caloriesPerDay: 2300,
    proteinGramsPerDay: 140,
    carbsGramsPerDay: 250,
    fatsGramsPerDay: 70,
    monetaryPerWeek: 150,
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = query.trim();

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      console.log('OrderForm -> submitting query:', trimmed, budgets);
      const res = await createOrder(trimmed, budgets);
      setResult(res);
    } catch (err) {
      setError('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Card className="gap-4">
          <CardHeader>
            <View className="flex-row items-center justify-between">
              <CardTitle>Create an Instacart Order with AI</CardTitle>
              <Badge>Beta</Badge>
            </View>
          </CardHeader>
          <CardContent>
            <View className="gap-4">
              <View className="gap-2">
                <Label>Specific requests</Label>
                <Textarea
                  value={query}
                  onChangeText={(t) => setQuery(t)}
                  placeholder="Optional (e.g., '2 apples, 1 gallon of milk')"
                  autoCapitalize="none"
                />
                <Text className="text-muted-foreground text-xs">Describe items or a menu (optional).</Text>
              </View>

              <Separator />

              <MacroBudget value={budgets} onChange={setBudgets} />

              <Button
                title={loading ? 'Creating Order...' : 'Create Order'}
                onPress={handleSubmit}
                disabled={loading}
                icon={!loading ? <ArrowRight color="#ffffff" size={18} /> : undefined}
                className="mt-1"
              />

              {loading && (
                <View className="items-center py-2">
                  <ActivityIndicator size="large" color="#7c3aed" />
                </View>
              )}

              {error && <Text className="text-red-400 text-center font-semibold">{error}</Text>}

              {result && result.weeklyMenu && result.shoppingList && (
                <MenuView weeklyMenu={result.weeklyMenu} shoppingList={result.shoppingList} />
              )}
            </View>
          </CardContent>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderForm;
