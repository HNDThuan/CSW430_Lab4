import React, { useEffect } from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadFavorites } from '../redux/contactSlide';

export default function Favorites({ navigation }) {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.contacts.favorites);

  useEffect(() => {
    AsyncStorage.getItem('favorites').then(data => {
      if (data) dispatch(loadFavorites(JSON.parse(data)));
    });
  }, []);

  return (
    <FlatList
      data={favorites}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('FavoriteDetail', { contact: item })
          }
        >
          <View
            style={{
              padding: 12,
              borderBottomWidth: 1,
              borderBottomColor: '#ccc',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Image
              source={{ uri: item.picture.thumbnail }}
              style={{ width: 50, height: 50, borderRadius: 25 }}
            />
            <Text style={{ padding: 12 }}>
              {item.name.first} {item.name.last}
            </Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}
