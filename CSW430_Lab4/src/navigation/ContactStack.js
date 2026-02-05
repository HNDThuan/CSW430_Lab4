import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Contact from '../screens/Contact';
import ProfileContact from '../screens/ProfileContact';

const Stack = createNativeStackNavigator();

export default function ContactStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="All Contacts" component={Contact} />
      <Stack.Screen name="Profile" component={ProfileContact} />
    </Stack.Navigator>
  );
}
