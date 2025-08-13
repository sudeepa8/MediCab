import { commonStyles } from "@/styles/common.style";
import { external } from "@/styles/external.style";
import color from "@/themes/app.colors";
import { fontSizes, windowHeight, windowWidth } from "@/themes/app.constant";
import fonts from "@/themes/app.fonts";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  transformLine: {
    transform: [{ rotate: "-90deg" }],
    height: windowHeight(50),
    width: windowWidth(40),
    position: "absolute",
    left: windowWidth(-50),
    top: windowHeight(-20),
  },

  // Modernized country code container
  countryCodeContainer: {
    width: windowWidth(75),
    // height:windowHeight(50),
    // borderWidth: 1,
    // borderColor: color.border,
    // borderRadius: 19,
    backgroundColor: "#fff",
    // paddingHorizontal: 9,
    // paddingVertical: 20,
    // elevation: 3,
    shadowColor: "#000",
    // shadowOpacity: 0.05,
    // shadowRadius: 3,
    marginRight: windowWidth(9),
  },

  // Modernized phone number input
  phoneNumberInput: {
    height: windowHeight(49),
   
    backgroundColor: "#fff",
    borderRadius: 19,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderWidth:1,
    borderColor: color.red,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },

  rememberMeText: {
    fontWeight: "400",
    fontFamily: fonts.medium,
    fontSize: fontSizes.FONT16,
    color: color.primaryText,
  },
  forgotPasswordText: {
    fontWeight: "400",
    fontFamily: fonts.medium,
    color: color.buttonBg,
    fontSize: fontSizes.FONT16,
  },

  newUserContainer: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.mt_12,
    ...external.as_center,
  },
  newUserText: {
    ...commonStyles.regularText,
  },
  signUpText: {
    ...commonStyles.mediumTextBlack12,
    fontFamily: fonts.bold,
    paddingHorizontal: windowHeight(4),
  },

  rememberTextView: {
    ...external.fd_row,
    ...external.ai_center,
    ...external.mt_5,
    ...external.js_space,
  },
});

export default styles;
