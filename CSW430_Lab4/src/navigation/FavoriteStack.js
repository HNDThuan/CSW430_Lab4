import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Favorites from '../screens/Favorites';
import FavoriteDetail from '../screens/FavoriteDetails';
import ProfileContact from '../screens/ProfileContact';

const Stack = createNativeStackNavigator();
export default function FavoriteStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="FavoritesList"
        component={Favorites}
        options={{ title: 'Favorites' }}
      />
      <Stack.Screen
        name="FavoriteDetail"
        component={ProfileContact}
        options={{ title: 'Favorite Detail' }}
      />
    </Stack.Navigator>
  );
}
