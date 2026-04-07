import BgImage from "@/assets/images/sleep-bg.svg";
import Button from "@/components/general/Button";
import { DarkGradientOverlay } from "@/components/general/DarkGradient";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import MeditateHeader from "@/components/tabs/MeditateHeader";
import MusicList from "@/components/tabs/MusicList";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import React from "react";
import { ImageBackground, ScrollView, StyleSheet, View } from "react-native";

const home = () => {
  return (
    <SafeAvoidingView safeAreaStyle={styles.container}>
      <BgImage
        style={{ position: "absolute" }}
        width="100%"
        height="100%"
        preserveAspectRatio="none"
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, width: "100%" }} // ← add this
        contentContainerStyle={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 20,
          paddingBottom: 30,
        }}
      >
        <View style={styles.content}>
          <MeditateHeader
            isDarkMode={true}
            title="Sleep Stories"
            subtitle="Soothing bedtime stories to help you fall
into a deep and natural sleep"
          />
          <Spacer size={30} />
          <View style={{ borderRadius: 10, overflow: "hidden", width: "100%" }}>
            <ImageBackground
              source={require("@/assets/images/ocean-moon.png")}
              style={{
                height: 235,
                width: "100%",
                borderRadius: 10,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <View style={styles.imgContent}>
                <ThemedText
                  style={{
                    fontSize: 36,
                    lineHeight: 1.08 * 36,
                    color: Colors.grey250,
                    textAlign: "center",
                    fontFamily: Fonts.garamondBold,
                  }}
                >
                  The Ocean Moon
                </ThemedText>
                <Spacer size={5} />
                <ThemedText
                  customStyles={{
                    color: Colors.grey220,
                    textAlign: "center",
                    maxWidth: 210,
                    fontFamily: Fonts.light,
                  }}
                >
                  Non-stop 8- hour mixes of our most popular sleep audio
                </ThemedText>

                <Spacer size={22} />
                <Button
                  type="secondary"
                  customStyles={{
                    width: 70,
                    height: 35,
                    borderRadius: 25,
                    padding: 0,
                    overflow: "visible",
                  }}
                  action={"/(tabs)/sleep/musiclist"}
                >
                  <ThemedText
                    color="primary"
                    weight="medium"
                    customStyles={{
                      fontSize: 12,
                      lineHeight: 18,
                      letterSpacing: 0.05,
                    }}
                  >
                    Start
                  </ThemedText>
                </Button>
              </View>
            </ImageBackground>
          </View>
          <MusicList number={4} />
        </View>
      </ScrollView>
      <DarkGradientOverlay />
    </SafeAvoidingView>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.backgroundBlue,
  },
  imgContent: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flex: 1, // ← replaces height: "85%"
    width: "100%",
    paddingHorizontal: 20,
    paddingTop: 105,
    alignItems: "center",
  },
});
