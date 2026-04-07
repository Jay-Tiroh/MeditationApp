import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import ThemedText from "@/components/general/ThemedText";
import React from "react";
import { StyleSheet, View } from "react-native";
import Spacer from "../general/Spacer";

import Headphone from "@/assets/images/headphone.svg";
import Like from "@/assets/images/red-heart.svg";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";

type HeroicComponentProps = {
  Ill: React.ComponentType<{
    width?: number | string;
    height?: number;
    style?: object;
  }>;
  title: string;
  subtitle: string;
  description: string;
};

const HeroicComponent = ({
  Ill,
  title,
  subtitle,
  description,
}: HeroicComponentProps) => {
  const darkPalette = {
    background: Colors.backgroundBlue,
    textPrimary: Colors.textGrey,
    textSecondary: Colors.textGrey,
  };

  const lightPalette = {
    background: Colors.background,
    textPrimary: Colors.textGrey,
    textSecondary: Colors.textGrey,
  };

  return (
    <>
      <View style={styles.wrapper}>
        {/* <HeroicComponent Ill={Ill} /> */}
        <Ill width={"100%"} height={414} />
        <SafeAvoidingView edges={["bottom"]} safeAreaStyle={styles.container}>
          <View
            style={{
              paddingHorizontal: 20,
              gap: 15,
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
              Happy Morning
            </ThemedText>
            <ThemedText type="tiny" weight="medium">
              COURSE
            </ThemedText>
            <ThemedText
              customStyles={{
                fontFamily: Fonts.light,
                lineHeight: 1.45 * 16,
                maxWidth: 320,
              }}
            >
              Ease the mind into a restful night’s sleep with these deep,
              amblent tones.
            </ThemedText>
          </View>
          <Spacer size={30} />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 20,
              alignItems: "center",
              width: "80%",
              maxWidth: 400,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <Like />
              <ThemedText
                weight="medium"
                type="tiny"
                customStyles={{
                  letterSpacing: 0,
                }}
              >
                24.234 Favorites
              </ThemedText>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <Headphone />
              <ThemedText
                weight="medium"
                type="tiny"
                customStyles={{
                  letterSpacing: 0,
                }}
              >
                34.234 Listening
              </ThemedText>
            </View>
          </View>
          <Spacer size={40} />
        </SafeAvoidingView>
      </View>
    </>
  );
};

export default HeroicComponent;

const styles = StyleSheet.create({
  wrapper: {
    padding: 0,
    paddingBottom: 10,
    // flex: 1,
    height: "100%",
    backgroundColor: Colors.background,
  },
  container: {
    padding: 0,
    paddingBottom: 10,
    flex: 1,
    backgroundColor: Colors.background,
  },
});
