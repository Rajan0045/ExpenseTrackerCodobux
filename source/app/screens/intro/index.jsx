import React from "react";
import { StatusBar, Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./style";

const Intro = ({ navigation }) => {

    const onPressGetStarted = () => {
        navigation.replace("tab_navigation");
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                backgroundColor="transparent"
                translucent
                barStyle="dark-content"
            />

            <View style={styles.imageContainer}>
                <Image
                    source={require("../../../assets/images/intro.png")}
                    resizeMode="contain"
                    style={styles.image}
                />
            </View>

            <View style={styles.bottomContainer}>

                <Text style={styles.title}>
                    Track Every Expense
                </Text>

                <Text style={styles.description}>
                    Manage your daily spending offline with ease and stay in control of your finances.
                </Text>

                <TouchableOpacity
                    activeOpacity={0.8}
                    style={styles.button}
                    onPress={onPressGetStarted}>

                    <Text style={styles.buttonText}>
                        Get Started
                    </Text>

                </TouchableOpacity>

            </View>

        </SafeAreaView>
    );
};

export default Intro;