import Headphone from "@/assets/images/headphone.svg";
import Like from "@/assets/images/red-heart.svg";
import Sleep1 from "@/assets/images/sleep1.svg";
import Sleep2 from "@/assets/images/sleep2.svg";
import Sleep3 from "@/assets/images/sleep3.svg";
import Sleep4 from "@/assets/images/sleep4.svg";
import Button from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import MusicList from "@/components/tabs/MusicList";
import { Colors } from "@/constants/colors";
import { SleepMusicData } from "@/constants/data";
import { Fonts } from "@/constants/fonts";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
export default function SleepOptions() {
  const { title } = useLocalSearchParams<{ title: string }>();

  const item =
    SleepMusicData.find((item) => item.title === title) || SleepMusicData[0];

  const navigate = useRouter();
  const onPress = (title: string, subtitle: string) => {
    navigate.push(
      `/(tabs)/sleep/music?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`,
    );
  };

  const Ill =
    item.src === "sleep1"
      ? Sleep1
      : item.src === "sleep2"
        ? Sleep2
        : item.src === "sleep3"
          ? Sleep3
          : Sleep4;
  return (
    <View style={styles.wrapper}>
      {/* <HeroicComponent Ill={Ill} /> */}
      <Ill width={"100%"} height={414} style={{ marginTop: -50 }} />
      <SafeAvoidingView edges={["bottom"]} safeAreaStyle={styles.container}>
        <View
          style={{
            paddingHorizontal: 20,
            gap: 15,
          }}
        >
          <ThemedText
            weight="bold"
            customStyles={{
              color: Colors.grey150,
              fontSize: 34,
              lineHeight: 1.081 * 34,
            }}
          >
            {item.title}
          </ThemedText>
          <ThemedText
            type="tiny"
            weight="medium"
            customStyles={{ color: Colors.grey500 }}
          >
            {item.details}
          </ThemedText>
          <ThemedText
            customStyles={{
              fontFamily: Fonts.light,
              lineHeight: 1.45 * 16,
              maxWidth: 320,
              color: Colors.grey500,
            }}
          >
            Ease the mind into a restful night’s sleep with these deep, amblent
            tones.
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
            <Like color={Colors.grey150} />
            <ThemedText
              weight="medium"
              type="tiny"
              customStyles={{
                letterSpacing: 0,
                color: Colors.grey150,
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
            <Headphone color={Colors.grey150} />
            <ThemedText
              weight="medium"
              type="tiny"
              customStyles={{
                letterSpacing: 0,
                color: Colors.grey150,
              }}
            >
              34.234 Listening
            </ThemedText>
          </View>
        </View>
        <Spacer size={40} />
        <View style={{ paddingHorizontal: 20, flex: 1 }}>
          <ThemedText
            weight="medium"
            customStyles={{
              fontSize: 24,
              lineHeight: 1.08 * 24,
              color: Colors.grey150,
            }}
          >
            Related
          </ThemedText>
          <Spacer size={10} />
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ flex: 1, width: "100%" }} // ← add this
          >
            <MusicList number={6} navType="replace" />
          </ScrollView>
        </View>
        <Spacer size={20} />
        <View style={{ paddingHorizontal: 20 }}>
          <Button
            type="faded"
            action={() => onPress(item.title, "Sleep Music")}
          >
            <ThemedText
              weight="medium"
              customStyles={{
                color: Colors.btnTextLight,
                fontSize: 14,
                lineHeight: 1.08 * 14,
                letterSpacing: 0.05,
              }}
            >
              PLAY
            </ThemedText>
          </Button>
        </View>
      </SafeAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 0,
    paddingBottom: 10,
    // flex: 1,
    height: "100%",
    backgroundColor: Colors.backgroundBlue,
  },
  container: {
    padding: 0,
    paddingBottom: 10,
    flex: 1,
    backgroundColor: Colors.backgroundBlue,
  },
});
