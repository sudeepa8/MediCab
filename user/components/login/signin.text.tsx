import { View, Text, Image } from "react-native";
import React from "react";
import { commonStyles } from "@/styles/common.style";
import { external } from "@/styles/external.style";

export default function SignInText({
  title,
  subtitle,
  imageSource,
  backgroundColor = "", // default white background
}: {
  title?: string;
  subtitle?: string;
  imageSource?: any; // pass require() or uri
  backgroundColor?: string;
}) {
  return (
    <View style={{ backgroundColor, padding: 10, borderRadius: 50}}>
      {imageSource && (
        <Image
          source={imageSource}
          style={{
            width: 200,
            height: 140,
            resizeMode: "contain",
            alignSelf: "center",
            marginBottom: 12,
          }}
        />
      )}
      <Text
        style={[
          commonStyles.formLabe2,
          { textAlign: "left", marginTop: -90 },
        ]}
      >
        {title ? title : ""}
      </Text>
      <Text
        style={[commonStyles.regularText, external.pt_4, { textAlign: "left" }]}
      >
        {subtitle ? subtitle : ""}
      </Text>
    </View>
  );
}
