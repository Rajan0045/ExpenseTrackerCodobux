import React, { useEffect } from "react";
import { Platform, StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { enableScreens } from "react-native-screens";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";
import { NavigationContainer } from "@react-navigation/native";
import { ThemeProvider } from "@rneui/themed";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { colors } from "./source/assets/styles/Colors";
import { Font } from "./source/assets/styles/FontsFamily";
import { dpFont } from "./source/assets/styles/Sizes";
import { Theme } from "./source/assets/styles/theme";
import { exitAlert, handleAndroidBackButton, removeAndroidBackButtonHandler } from "./source/helpers/backNavigationHandler";
import { StackScreens } from "./source/navigation/StackNavigator";
import { persistor, store } from "./source/redux/store";

enableScreens();

export const navigationRef = React.createRef();

export function navigate(name, params, reset) {
    if (reset) {
        navigationRef.current?.reset({
            index: 0,
            routes: [{ name }],
        });
    } else {
        navigationRef.current?.navigate(name, params);
    }
}

const toastConfig = {
    success: (props) => (
        <BaseToast
            text1={props?.props?.text1}
            text1NumberOfLines={3}
            style={{ backgroundColor: colors.lightgreen, borderLeftColor: colors.secondary, marginTop: Platform.OS === "ios" ? 20 : 8 }}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            text1Style={{ fontSize: dpFont(14), fontFamily: Font.regular, color: colors.black }}
        />
    ),
    error: (props) => (
        <ErrorToast
            text1={props?.props?.text1}
            text1NumberOfLines={3}
            style={{ backgroundColor: colors.white, borderLeftColor: colors.red, marginTop: Platform.OS === "ios" ? 20 : 8 }}
            contentContainerStyle={{ paddingHorizontal: 15 }}
            text1Style={{ fontSize: dpFont(14), fontFamily: Font.regular, color: colors.black }}
        />
    ),
};

function App() {

    useEffect(() => {
        const backHandler = handleAndroidBackButton(exitAlert);
        return () => removeAndroidBackButtonHandler(backHandler);
    }, []);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Provider store={store}>
                <PersistGate persistor={persistor}>
                    <ThemeProvider theme={Theme}>
                        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={Platform.OS === "android" ? ["top", "bottom"] : ["top"]}>
                            <StatusBar backgroundColor={colors.background} barStyle="dark-content" />
                            <NavigationContainer ref={navigationRef}>
                                <StackScreens />
                            </NavigationContainer>
                        </SafeAreaView>
                        <Toast config={toastConfig} />
                    </ThemeProvider>
                </PersistGate>
            </Provider>
        </GestureHandlerRootView>
    );
}

export default App;