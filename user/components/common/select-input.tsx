import React from "react";
import { View, Text, StyleSheet, Platform } from "react-native";
import { useTheme } from "@react-navigation/native";
import RNPickerSelect from "react-native-picker-select";
import { Ionicons } from "@expo/vector-icons";
import color from "@/themes/app.colors";
import fonts from "@/themes/app.fonts";
import { windowHeight, windowWidth } from "@/themes/app.constant";

interface InputProps {
  title: string;
  placeholder: string;
  items: { label: string; value: string }[];
  value?: string;
  warning?: string;
  onValueChange: (value: string) => void;
  showWarning?: boolean;
}

export default function SelectInput({
  title,
  placeholder,
  items,
  value,
  warning,
  onValueChange,
  showWarning,
}: InputProps) {
  const { colors } = useTheme();

  return (
    <View>
      {/* Optional title */}
      {/* <Text style={[styles.title, { color: colors.text }]}>{title}</Text> */}
      <View
        style={{
          height: Platform.OS === "ios" ? windowHeight(50) : windowHeight(80),
          justifyContent: "center",
        }}
      >
        <RNPickerSelect
          onValueChange={onValueChange}
          items={items}
          placeholder={{ label: placeholder, value: null }}
          value={value}
          style={{
            inputIOS: styles.inputIOS,
            inputAndroid: styles.inputAndroid,
          }}
          Icon={() => <Ionicons name="chevron-down" size={20} color="gray"  style={{ marginRight: 40 }} />}
          useNativeAndroidPickerStyle={false}
          modalProps={{ hardwareAccelerated: true }}
          doneText="Done"
          
        />
      </View>
      {showWarning && <Text style={styles.warning}>{warning}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.medium,
    fontSize: windowWidth(20),
    marginVertical: windowHeight(8),
  },
  inputIOS: {
    fontSize: 12,
    paddingVertical: 18, // enough padding for iOS to show text
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#e1dfdfff",
    borderRadius: 15,
    color: "#655c5cff",
    paddingRight: 10, // room for icon
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: "#ede8e8ff",
    borderRadius: 15,
    color: "#646161ff",
    paddingRight: 3,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  warning: {
    color: color.red,
    marginTop: 3,
  },
});
