import { StyleSheet } from "react-native";
import { Font } from "../../../assets/styles/FontsFamily";
import { dpFont, dpHeight, dpSpacing } from "../../../assets/styles/Sizes";
import { colors } from "../../../assets/styles/Colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    imageContainer: {
        flex: 0.58,
        justifyContent: "center",
        alignItems: "center"
    },
    image: {
        width: "82%",
        height: "82%"
    },
    bottomContainer: {
        flex: 0.42,
        paddingHorizontal: dpSpacing(6),
        justifyContent: "space-between",
        paddingBottom: dpHeight(5)
    },
    title: {
        fontSize: dpFont(30),
        fontFamily: Font.bold,
        color: colors.black,
        textAlign: "center"
    },
    description: {
        fontSize: dpFont(16),
        fontFamily: Font.regular,
        color: colors.darkgrey,
        textAlign: "center",
        lineHeight: dpHeight(3.2),
        marginTop: dpHeight(2)
    },
    button: {
        height: dpHeight(7),
        borderRadius: dpHeight(3.5),
        backgroundColor: colors.primary,
        justifyContent: "center",
        alignItems: "center"
    },
    buttonText: {
        fontSize: dpFont(17),
        fontFamily: Font.semiBold,
        color: colors.white
    }
});

export default styles;