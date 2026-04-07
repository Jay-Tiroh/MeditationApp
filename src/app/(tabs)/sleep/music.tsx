import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";

const index = () => {
  const { title, subtitle } = useLocalSearchParams<{
    title: string;
    subtitle: string;
  }>();
  return (
    <>
      <ImageBackground
        source={require("@/assets/images/music-music.png")}
        style={styles.background}
        resizeMode="cover"
      >
        <View
          style={{
            paddingHorizontal: 20,
            gap: 15,
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <ThemedText
            // color="primary"
            weight="bold"
            customStyles={{
              fontSize: 34,
              lineHeight: 1.081 * 34,
              color: Colors.grey150,
            }}
          >
            {title ?? "Night Island"}
          </ThemedText>
          <ThemedText
            type="tiny"
            weight="medium"
            customStyles={{
              color: "#98A1BD",
            }}
          >
            {subtitle ?? "SLEEP MUSIC"}
          </ThemedText>
        </View>
      </ImageBackground>
    </>
  );
};

export default index;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
