import { View, Text, TouchableOpacity, Image } from "react-native";
import React, { useState } from "react";
import { windowHeight } from "@/themes/app.constant";
import SignInText from "@/components/login/signin.text";
import OTPTextInput from "react-native-otp-textinput";
import { style } from "./style";
import color from "@/themes/app.colors";
import { external } from "@/styles/external.style";
import Button from "@/components/common/button";
import { router, useLocalSearchParams } from "expo-router";
import { commonStyles } from "@/styles/common.style";
import { useToast } from "react-native-toast-notifications";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthContainer1 from "@/utils/container/auth-container1";
import Images from "@/utils/images";
import styles from "@/utils/container/style";
import SignIn1 from "@/components/login/sign";


export default function OtpVerificationScreen() {
  const [otp, setOtp] = useState("");
  const [loader, setLoader] = useState(false);
  const toast = useToast();
  const { phoneNumber } = useLocalSearchParams();

  const handleSubmit = async () => {
    if (otp === "") {
      toast.show("Please fill the fields!", {
        placement: "bottom",
      });
    } else {
      setLoader(true);
      const otpNumbers = `${otp}`;
      await axios
        .post(`${process.env.EXPO_PUBLIC_SERVER_URI}/verify-otp`, {
          phone_number: phoneNumber,
          otp: otpNumbers,
        })
        .then(async (res) => {
          setLoader(false);
          if (res.data.user.email === null) {
            router.push({
              pathname: "/(routes)/registration",
              params: { user: JSON.stringify(res.data.user) },
            });
            toast.show("Account verified!");
          } else {
            await AsyncStorage.setItem("accessToken", res.data.accessToken);
            router.push("/(tabs)/home");
          }
        })
        .catch(() => {
          setLoader(false);
          toast.show("Something went wrong! please re check your otp!", {
            type: "danger",
            placement: "bottom",
          });
        });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <AuthContainer1
        topSpace={windowHeight(20)}
        imageShow={true}
        container={
          <View>
      {/* Show image here */}
      
  
 

            <SignIn1
  imageSource={Images.cab1}
  subtitle={"Check your phone number for the OTP!"}
/>


            <OTPTextInput
              handleTextChange={(code) => setOtp(code)}
              inputCount={4}
              textInputStyle={style.otpTextInput}
              tintColor={color.subtitle}
              autoFocus={false}
            />

            <View style={[external.mt_30]}>
              <Button
                title="Verify"
                onPress={handleSubmit}
                disabled={loader}
              />
            </View>

            <View style={[external.mb_15]}>
              <View
                style={[
                  external.pt_10,
                  external.Pb_10,
                  { flexDirection: "row", gap: 5, justifyContent: "center" },
                ]}
              >
                <Text style={[commonStyles.regularText]}>
                  Not Received yet?
                </Text>
                <TouchableOpacity>
                  <Text style={[style.signUpText, { color: "#000" }]}>
                    Resend it
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        }
      />
    </View>
  );
}
