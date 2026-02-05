import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/contactSlide'; // Import hàm toggle mới
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ProfileContact({ route, navigation }) {
  const { contact } = route.params;
  const dispatch = useDispatch();

  const favorites = useSelector(state => state.contacts.favorites);

  const isFavorite = favorites.some(
    item => item.login.uuid === contact.login.uuid,
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: contact.picture.large }} style={styles.avatar} />
        <Text style={styles.name}>
          {contact.name.first} {contact.name.last}
        </Text>
        <View style={styles.phoneHeaderContainer}>
          <Icon name="phone" size={18} color="white" />
          <Text style={styles.phoneHeader}>{contact.phone}</Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.infoRow}>
          <Icon name="email" size={24} color="black" style={styles.icon} />
          <View style={styles.infoTextContainer}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{contact.email}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Icon name="phone" size={24} color="black" style={styles.icon} />
          <View style={styles.infoTextContainer}>
            <Text style={styles.label}>Work</Text>
            <Text style={styles.value}>{contact.phone}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Icon name="smartphone" size={24} color="black" style={styles.icon} />
          <View style={styles.infoTextContainer}>
            <Text style={styles.label}>Personal</Text>
            <Text style={styles.value}>{contact.cell}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.favButton}
        onPress={() => dispatch(toggleFavorite(contact))}
      >
        <Icon
          name={isFavorite ? 'favorite' : 'favorite-border'}
          size={32}
          color={isFavorite ? 'blue' : 'black'}
        />
        <Text
          style={[styles.favText, { color: isFavorite ? 'blue' : 'black' }]}
        >
          {isFavorite ? 'REMOVE FROM FAVORITES' : 'ADD TO FAVORITES'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: {
    backgroundColor: 'blue',
    alignItems: 'center',
    paddingVertical: 40,
    position: 'relative',
  },
  backButton: { position: 'absolute', top: 20, left: 20 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.7)',
    marginBottom: 10,
  },
  name: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  phoneHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  phoneHeader: { color: 'white', fontSize: 16, marginLeft: 8 },
  detailsContainer: { paddingHorizontal: 20 },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  icon: { marginRight: 20, width: 25 },
  infoTextContainer: { flex: 1 },
  label: { fontSize: 16, fontWeight: 'bold', color: 'black' },
  value: { fontSize: 15, color: 'blue' },
  favButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    padding: 15,
  },
  favText: { fontWeight: 'bold', marginLeft: 10, fontSize: 14 },
});
