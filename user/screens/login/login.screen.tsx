import React, { useState } from "react";
import { View, Text, Image } from "react-native";
import AuthContainer from "@/utils/container/auth-container";
import { windowHeight } from "@/themes/app.constant";
import styles from "./styles";
import Images from "@/utils/images";
import SignIn1 from "@/components/login/sign";
import { external } from "@/styles/external.style";
import PhoneNumberInput from "@/components/login/phone-number.input";
import Button from "@/components/common/button";
import { router } from "expo-router";
import { useToast } from "react-native-toast-notifications";
import axios from "axios";

export default function LoginScreen() {
  const [phone_number, setphone_number] = useState("");
  const [loading, setloading] = useState(false);
  const [countryCode, setCountryCode] = useState("+880");
  const toast = useToast();

  const handleSubmit = async () => {
    if (phone_number === "" || countryCode === "") {
      toast.show("Please fill the fields!", {
        placement: "bottom",
      });
      return;
    }

    setloading(true);
    const phoneNumber = `${countryCode}${phone_number}`;
    console.log("Sending request to:", `${process.env.EXPO_PUBLIC_SERVER_URI}/registration`);
    console.log("Payload:", { phone_number: phoneNumber });

    try {
      const res = await axios.post(`${process.env.EXPO_PUBLIC_SERVER_URI}/registration`, {
        phone_number: phoneNumber,
      });
      setloading(false);
      router.push({
        pathname: "/(routes)/otp-verification",
        params: { phoneNumber },
      });
    } catch (error) {
      console.log("Axios error:", error);
      setloading(false);
      toast.show("Something went wrong! Please re-check your phone number!", {
        type: "danger",
        placement: "bottom",
      });
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "lavender" }}>
      <AuthContainer
        topSpace={windowHeight(15)}
        imageShow={true}
        container={
          <View>
            <View>
              <Image style={styles.transformLine} source={Images.line} />
              <SignIn1 imageSource={Images.cab1} />
              <View style={[external.mt_10, external.Pb_10]}>
                <PhoneNumberInput
                  phone_number={phone_number}
                  setphone_number={setphone_number}
                  countryCode={countryCode}
                  setCountryCode={setCountryCode}
                />
                <View style={[external.mt_25, external.Pb_15]}>
                  <Button
                    title="Get OTP"
                    onPress={handleSubmit}
                    disabled={loading}
                  />
                </View>
              </View>
            </View>
          </View>
        }
      />
    </View>
  );
}
