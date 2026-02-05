import React from 'react';
import { Image } from 'react-native';

export default function ContactThum({ uri }) {
  return (
    <Image
      source={{ uri }}
      style={{ width: 80, height: 80, borderRadius: 40 }}
    />
  );
}
