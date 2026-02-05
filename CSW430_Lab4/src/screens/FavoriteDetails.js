import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function FavoriteDetail({ route }) {
  const { contact } = route.params;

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
        {/* Email Row */}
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
            <Text style={styles.value}>{contact.cell || contact.phone}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    backgroundColor: 'blue',
    alignItems: 'center',
    paddingVertical: 40,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  phoneHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  phoneHeader: {
    color: 'white',
    fontSize: 16,
    marginLeft: 8,
  },
  detailsContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  icon: {
    marginRight: 20,
    width: 30,
    textAlign: 'center',
  },
  infoTextContainer: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  value: {
    fontSize: 15,
    color: 'blue',
    marginTop: 2,
  },
});
