import { configureStore } from '@reduxjs/toolkit';
import contactReducer from './contactSlide';

export const store = configureStore({
  reducer: {
    contacts: contactReducer,
  },
});
