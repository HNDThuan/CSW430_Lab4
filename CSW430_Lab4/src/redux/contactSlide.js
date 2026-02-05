import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const fetchContacts = createAsyncThunk(
  'contacts/fetchContacts',
  async () => {
    const res = await fetch('https://randomuser.me/api/?results=50');
    const data = await res.json();
    return data.results;
  },
);

const contactSlice = createSlice({
  name: 'contacts',
  initialState: {
    contacts: [],
    favorites: [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const contact = action.payload;

      const index = state.favorites.findIndex(
        item => item.login.uuid === contact.login.uuid,
      );

      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(contact);
      }

      AsyncStorage.setItem('favorites', JSON.stringify(state.favorites));
    },

    loadFavorites: (state, action) => {
      state.favorites = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchContacts.fulfilled, (state, action) => {
      state.contacts = action.payload;
    });
  },
});

export const { toggleFavorite, loadFavorites } = contactSlice.actions;
export default contactSlice.reducer;
