import { Platform } from "react-native";
import TabNavigation from "./BottomTabsNavigator";
import Intro from "../app/screens/intro";



const { createStackNavigator, TransitionPresets, CardStyleInterpolators } = require("@react-navigation/stack");

const Stack = createStackNavigator();


const screenFadeTransition = {
  cardStyleInterpolator: ({ current, next, layouts }) => {
    return {
      cardStyle: {
        opacity: current.progress,
      },
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
          extrapolate: "clamp",
        }),
      },
    };
  },
};

const StackScreens = () => (
  <Stack.Navigator
    initialRouteName="intro"
    screenOptions={{
      ...TransitionPresets.SlideFromRightIOS,
      gestureEnabled: true,
      presentation: Platform.OS === 'android' ? 'modal' : null,
      cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
    }}
  >

    <Stack.Screen
      name="intro"
      component={Intro}
      options={{
        headerMode: 'screen',
        headerShown: false,
      }}
    />

    <Stack.Screen
      name="tab_navigation"
      component={TabNavigation}
      options={{
        headerMode: 'screen',
        headerShown: false,
      }}
    />
  </Stack.Navigator>
);


export { StackScreens };

