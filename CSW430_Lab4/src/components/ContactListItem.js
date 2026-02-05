import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';

export default function ContactListItem({ contact, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ flexDirection: 'row', padding: 10 }}>
        <Image
          source={{ uri: contact.picture.thumbnail }}
          style={{ width: 50, height: 50, borderRadius: 25 }}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>
            {contact.name.first} {contact.name.last}
          </Text>
          <Text style={{ color: 'blue' }}>{contact.phone}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
