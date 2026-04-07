import Button from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import { useUser } from "@/context/UserContext";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
const welcome = () => {
  const { user } = useUser();
  const name = user?.username?.slice(0, 8) ?? "Jethro";
  return (
    <SafeAvoidingView safeAreaStyle={styles.container}>
      {/* <BgImage style={styles.bg} width={"100%"} /> */}
      <ImageBackground
        source={require("@/assets/images/welcome.png")}
        style={styles.image}
      >
        <View style={styles.content}>
          <View style={{ gap: 15 }}>
            <View>
              <ThemedText
                type="title"
                weight="bold"
                customStyles={{ color: Colors.textLight, textAlign: "center" }}
              >
                Hi {name}, Welcome
              </ThemedText>
              <ThemedText
                type="title"
                customStyles={{
                  color: Colors.textLight,
                  textAlign: "center",
                  fontFamily: Fonts.light,
                }}
              >
                to Silent Moon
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
              Explore the app, Find some peace of mind to prepare for
              meditation.
            </ThemedText>
          </View>
          <Button type="secondary" action={"/(welcome)/chooseTopic"}>
            <ThemedText color="primary" weight="medium" type="tiny">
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
    backgroundColor: Colors.textPurple,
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
