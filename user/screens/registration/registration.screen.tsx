import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  Image,
  TextInput,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { windowHeight, windowWidth } from "@/themes/app.constant";
import Button from "@/components/common/button";
import { router, useLocalSearchParams } from "expo-router";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";

// Input component with titleColor support
function Input({
  title,
  placeholder,
  value,
  onChangeText,
  showWarning,
  warning,
  disabled,
  keyboardType,
  titleColor = "#000", // default black
}: {
  title: string;
  placeholder?: string;
  value: string;
  onChangeText?: (text: string) => void;
  showWarning?: boolean;
  warning?: string;
  disabled?: boolean;
  keyboardType?: any;
  titleColor?: string;
}) {
  return (
    <View style={{ marginBottom: windowHeight(15) }}>
      <Text style={[styles.inputTitle, { color: titleColor }]}>{title}</Text>
      <TextInput
        style={[
          styles.textInput,
          disabled && { backgroundColor: "#e0e0e0" },
          showWarning && { borderColor: "red" },
        ]}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        editable={!disabled}
        keyboardType={keyboardType}
      />
      {showWarning && warning ? (
        <Text style={styles.warningText}>{warning}</Text>
      ) : null}
    </View>
  );
}

export default function RegistrationScreen() {
  const { colors } = useTheme();
  const { user } = useLocalSearchParams() as any;
  const parsedUser = JSON.parse(user);
  const [emailFormatWarning, setEmailFormatWarning] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (key: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await axios
      .post(`${process.env.EXPO_PUBLIC_SERVER_URI}/email-otp-request`, {
        email: formData.email,
        name: formData.name,
        userId: parsedUser.id,
      })
      .then((res) => {
        setLoading(false);
        const userData: any = {
          id: parsedUser.id,
          name: formData.name,
          email: formData.email,
          phone_number: parsedUser.phone_number,
          token: res.data.token,
        };
        router.push({
          pathname: "/(routes)/email-verification",
          params: { user: JSON.stringify(userData) },
        });
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
      });
  };

  return (
    <ImageBackground
      source={require("@/assets/images/authImage/authBg.png")}
      style={styles.bgImage}
    >
      <LinearGradient
        colors={["rgba(252, 250, 255, 0.85)", "rgba(188, 200, 247, 0.6)"]}
        style={styles.overlay}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Logo */}
          <Image
            source={require("@/assets/images/onBoarding/cab1.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />

          <View style={styles.formCard}>
            {/* Title with custom color */}
            <Text style={styles.titleText}>Create your account</Text>

            <Input
              title="Name"
              placeholder="Enter your name"
              value={formData?.name}
              onChangeText={(text) => handleChange("name", text)}
              showWarning={showWarning && formData.name === ""}
              warning={"Please enter your name!"}
              titleColor="#888989ff"
            />

            <Input
              title="Phone Number"
              placeholder="Enter your phone number"
              value={parsedUser?.phone_number}
              disabled={true}
              titleColor="#888989ff"
            />

            <Input
              title="Email Address"
              placeholder="Enter your email address"
              keyboardType="email-address"
              value={formData.email}
              onChangeText={(text) => handleChange("email", text)}
              showWarning={
                (showWarning && formData.email === "") || emailFormatWarning !== ""
              }
              warning={
                emailFormatWarning !== ""
                  ? "Please enter your email!"
                  : "Please enter a valid email!"
              }
              titleColor="#888989ff"
            />

            <LinearGradient
              colors={["#00c6ff", "#0072ff"]}
              style={styles.gradientButton}
            >
              <Button
                onPress={handleSubmit}
                title="Next"
                disabled={loading}
                backgroundColor="transparent"
                textColor="#fff"
              />
            </LinearGradient>
          </View>
        </ScrollView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    width: "100%",
    height: windowHeight(700),
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingTop: windowHeight(40),
    paddingHorizontal: windowWidth(20),
  },
  logoImage: {
    width: windowWidth(300),
    height: windowHeight(80),
    alignSelf: "center",
    marginBottom: windowHeight(10),
  },
  formCard: {
    backgroundColor: "rgba(8, 43, 245, 0.1)",
    padding: windowWidth(50),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(246, 249, 250, 0.3)",
    shadowColor: "#f4f8f8ff",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  titleText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#808183ff",
    textAlign: "center",
    marginBottom: windowHeight(20),
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  textInput: {
    height: 45,
    borderWidth: 1,
    borderColor: "#f8f5f5ff",
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  warningText: {
    color: "red",
    marginTop: 5,
    fontSize: 13,
  },
  gradientButton: {
    marginTop: windowHeight(15),
    borderRadius: 12,
    overflow: "hidden",
  },
});
