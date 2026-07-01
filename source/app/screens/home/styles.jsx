import { colors } from "../../../assets/styles/Colors";
import { Font } from "../../../assets/styles/FontsFamily";
import { dpBorderWidth, dpFont, dpHeight, dpSpacing } from "../../../assets/styles/Sizes";
const { StyleSheet } = require("react-native");

const styles = StyleSheet.create({
    ScrollView: {
        flex: 1
    },
    contentContainerStyle: {
        flexGrow: 1
    },
    searchView: {
        paddingHorizontal: dpSpacing(5)
    },
    suggestionsListContainerStyle: {
        backgroundColor: colors.background,
        borderRadius: dpHeight(2),
        maxHeight: dpHeight(30)
    },
    suggestionsListTextStyle: {
        fontSize: dpFont(15),
        color: colors.black,
        fontFamily: Font.regular
    },
    inputContainerStyleAutoCom: {
        backgroundColor: colors.background,
        borderRadius: dpHeight(2),
        borderWidth: dpBorderWidth(0.3),
        borderColor: colors.border
    },
    autoCompleteStyle: {
        fontSize: dpFont(16),
        color: colors.black,
        paddingLeft: dpHeight(2.2),
    },
    borderActive: {
        borderColor: colors.secondary,
        borderWidth: dpBorderWidth(0.5)
    }
})
export default styles;