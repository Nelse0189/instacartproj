import React from 'react';
import { TextInput, TextInputProps } from 'react-native';

export function Input(props: TextInputProps) {
  return (
    <TextInput
      placeholderTextColor="#9ca3af"
      className="text-base rounded-md px-4 py-3 border border-border bg-input text-white"
      {...props}
    />
  );
}

export default Input;
