import React, { useEffect } from 'react';
import { FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContacts } from '../redux/contactSlide';
import ContactListItem from '../components/ContactListItem';

export default function Contact({ navigation }) {
  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts.contacts);

  useEffect(() => {
    dispatch(fetchContacts());
  }, []);

  return (
    <FlatList
      data={contacts}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => (
        <ContactListItem
          contact={item}
          onPress={() => navigation.navigate('Profile', { contact: item })}
        />
      )}
    />
  );
}
