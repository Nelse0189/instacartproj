import React from 'react';
import OrderForm from './src/components/OrderForm';
import { View } from 'react-native';

function App() {
  return (
    <View className="flex-1 bg-background">
      <OrderForm />
    </View>
  );
}

export default App;
