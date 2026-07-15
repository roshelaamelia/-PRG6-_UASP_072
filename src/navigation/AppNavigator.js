import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PeopleScreen from "../screens/PeopleScreen";
import FormPeopleScreen from "../screens/FormPeopleScreen";
import TrackerScreen from "../screens/TrackerScreen";
import FormTrackerScreen from "../screens/FormTrackerScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="People">
        <Stack.Screen name="People" component={PeopleScreen} options={{ title: "People" }} />
        <Stack.Screen name="FormPeople" component={FormPeopleScreen} options={{ title: "Form People" }} />
        <Stack.Screen name="Tracker" component={TrackerScreen} options={{ title: "Tracker" }} />
        <Stack.Screen name="FormTracker" component={FormTrackerScreen} options={{ title: "Form Tracker" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
