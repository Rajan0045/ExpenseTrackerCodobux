import React from "react";
import { Platform, StyleSheet, Vibration, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import Home from "../app/screens/home/index";
import Analytics from "../app/screens/Analytics/index"
 // import Header from "../app/components/header/Header";
import { colors } from "../assets/styles/Colors";
import { Font } from "../assets/styles/FontsFamily";
import { dpFont, dpHeight, dpSpacing, dpWidth } from "../assets/styles/Sizes";

const Tab = createBottomTabNavigator();

const TabNavigation = () => {

  return (
    <Tab.Navigator
      screenListeners={{
        tabPress: () => Vibration.vibrate(20),
      }}
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mediumgrey,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, focused }) => {
          let iconName = "home-outline";
          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          }
          if (route.name === "Analytics") {
            iconName = focused ? "stats-chart" : "stats-chart-outline";
          }
          return (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <Ionicons
                name={iconName}
                size={dpFont(24)}
                color={color}
              />
            </View>
          );
        }
      })}>

      <Tab.Screen
        name="Home"
        component={Home}
        // options={{
        //   header: () => (
        //     <Header title="Expense Tracker" />
        //   )
        // }}
      />

      <Tab.Screen
        name="Analytics"
        component={Analytics}
        // options={{
        //   header: () => (
        //     <Header title="Analytics" />
        //   )
        // }}
      />

    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: Platform.OS === "ios" ? dpHeight(10) : dpHeight(9),
    paddingTop: dpSpacing(2),
    paddingBottom: Platform.OS === "ios" ? dpSpacing(3) : dpSpacing(1.5),
    backgroundColor: colors.white,

    borderTopWidth: 0,

    elevation: 10,

    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.15,
    shadowRadius: 8
  },

  iconContainer: {
    width: dpWidth(11),
    height: dpWidth(11),
    borderRadius: dpWidth(10),
    justifyContent: "center",
    alignItems: "center"
  },

  activeIcon: {
    backgroundColor: colors.gradientgreen
  },

  tabLabel: {
    fontSize: dpFont(11),
    fontFamily: Font.medium,
    marginTop: dpHeight(.2)
  }
});

export default TabNavigation;