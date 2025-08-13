import {
  View,
  Text,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { ReactNode } from "react";
import { external } from "@/styles/external.style";
import Images from "../images";
import { windowHeight, windowWidth } from "@/themes/app.constant";
import styles from "./style";

type Props = {
  container: ReactNode;
  topSpace: any;
  imageShow: boolean;
};

const AuthContainer1= ({ container, topSpace, imageShow }: Props) => {
  return (
    <KeyboardAvoidingView
      style={[external.fx_1]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {imageShow && (
        <Text
          style={{
            // fontFamily: "TT-Octosquares-Medium",
            // fontSize: windowWidth(30),
            // textAlign: "center",
            // paddingTop: windowHeight(50),
            // marginTop: topSpace,
      width: '100%',
      height: windowHeight(350),
      marginBottom: windowHeight(0),
          }}
        >
         
        </Text>
      )}
      <Image
  style={[
    styles.backgroundImage,
    {
      marginTop: topSpace,
      width: '100%',
      height: windowHeight(410),
      marginBottom: windowHeight(300),
    }
  ]}
  source={Images.otp1}
/>


      <View style={styles.contentContainer}>
        <View style={[styles.container]}>
          <ScrollView>{container}</ScrollView>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AuthContainer1;
