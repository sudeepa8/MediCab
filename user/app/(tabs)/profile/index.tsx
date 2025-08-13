import { View, Text, Image, ScrollView } from "react-native";
import React from "react";
import { fontSizes, windowHeight, windowWidth } from "@/themes/app.constant";
import Input from "@/components/common/input";
import Button from "@/components/common/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useGetUserData } from "@/hooks/useGetUserData";
import color from "@/themes/app.colors";
import images from "@/utils/images";

export default function Profile() {
  const { user, loading } = useGetUserData();

  if (loading) return null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: color.buttonBg,
          paddingVertical: 40,
          alignItems: "center",
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
        }}
      >
        <Image
  source={images.user1}  // directly pass the imported image reference
  style={{
    width: 150,
    height: 150,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  }}
/>
        <Text
          style={{
            fontSize: fontSizes.FONT22,
            fontWeight: "bold",
            color: "#fff",
          }}
        >
          {user?.name || "Your Name"}
        </Text>
        <Text style={{ fontSize: fontSizes.FONT14, color: "#fff" }}>
          {user?.email}
        </Text>
      </View>

      {/* Profile Form */}
      <View
        style={{
          marginTop: -10,
          backgroundColor: "#fff",
          borderRadius: 20,
          padding: windowWidth(20),
          marginHorizontal: 15,
          elevation: 3,
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 5,
        }}
      >
        <Input
          title="Name"
          value={user?.name}
          onChangeText={() => {}}
          placeholder="Enter your name"
        />
        <Input
          title="Email Address"
          value={user?.email}
          onChangeText={() => {}}
          placeholder="Enter your email"
          disabled
        />
        <Input
          title="Phone Number"
          value={user?.phone_number}
          onChangeText={() => {}}
          placeholder="Enter your phone number"
          disabled
        />

        {/* Logout Button */}
        <View style={{ marginVertical: 25 }}>
          <Button
            onPress={async () => {
              await AsyncStorage.removeItem("accessToken");
              router.push("/(routes)/login");
            }}
            title="Log Out"
            backgroundColor="crimson"
          />
        </View>
      </View>
    </ScrollView>
  );
}
