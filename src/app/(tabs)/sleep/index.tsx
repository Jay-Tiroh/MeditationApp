import Button from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
const welcome = () => {
  const name = "Jethro";
  return (
    <SafeAvoidingView safeAreaStyle={styles.container}>
      {/* <BgImage style={styles.bg} width={"100%"} /> */}
      <ImageBackground
        source={require("@/assets/images/sleep-bg.png")}
        style={styles.image}
      >
        <View style={styles.content}>
          <View style={{ gap: 15 }}>
            <View>
              <ThemedText
                type="title"
                weight="bold"
                customStyles={{ color: Colors.grey150, textAlign: "center" }}
              >
                Wecome to Sleep
              </ThemedText>
            </View>
            <ThemedText
              customStyles={{
                color: Colors.textGrey,
                textAlign: "center",
                fontFamily: Fonts.light,
                maxWidth: 320,
              }}
            >
              Explore the new king of sleep. It uses sound and vesualization to
              create perfect conditions for refreshing sleep.
            </ThemedText>
          </View>
          <Button type="faded" action={"/(tabs)/sleep/home"}>
            <ThemedText
              customStyles={{ color: Colors.btnTextLight }}
              weight="medium"
              type="tiny"
            >
              Get Started
            </ThemedText>
          </Button>
        </View>
      </ImageBackground>
    </SafeAvoidingView>
  );
};

export default welcome;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.backgroundBlue,
  },
  image: {
    width: "100%",
    height: "100%",
    // position: "absolute",
    resizeMode: "cover",
    justifyContent: "center",
  },
  content: {
    width: "100%",
    height: "85%",
    paddingHorizontal: 20,
    paddingTop: 105,
    justifyContent: "space-between",
    alignItems: "center",
  },
});
