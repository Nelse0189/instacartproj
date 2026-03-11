import React from 'react';
import { TextInput, TextInputProps } from 'react-native';

export function Textarea(props: TextInputProps) {
  return (
    <TextInput
      multiline
      textAlignVertical="top"
      placeholderTextColor="#9ca3af"
      className="rounded-md px-4 py-3 min-h-40 border border-border bg-input text-white"
      {...props}
    />
  );
}

export default Textarea;
