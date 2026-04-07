import ThemedText from "@/components/general/ThemedText";
import CustomHeader from "@/components/navigation/CustomHeader";
import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";

const index = () => {
  const { title, subtitle } = useLocalSearchParams<{
    title: string;
    subtitle: string;
  }>();
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          header: () => (
            <CustomHeader
              goBackBGColor={true}
              goBack={true}
              rightBtn={true}
              rightBtnBgColor="#B6B8BF"
              goBackType="cross"
            />
          ),
        }}
      />
      <ImageBackground
        source={require("@/assets/images/course-music.png")}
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
            color="primary"
            weight="bold"
            customStyles={{
              fontSize: 34,
              lineHeight: 1.081 * 34,
            }}
          >
            {title ?? "Focus Music"}
          </ThemedText>
          <ThemedText type="tiny" weight="medium">
            {subtitle ?? "7 DAYS OF CALM"}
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
