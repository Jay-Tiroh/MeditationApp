import PlayIll from "@/assets/images/meditate-play.svg";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import MeditateHeader from "@/components/tabs/MeditateHeader";
import PlayCard from "@/components/tabs/PlayCard";
import { Colors } from "@/constants/colors";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const imageMap: Record<string, any> = {
  img1: require("@/assets/images/img1.png"),
  img2: require("@/assets/images/img2.png"),
  img3: require("@/assets/images/img3.png"),
  img4: require("@/assets/images/img4.png"),
};
const ImageLeft = [
  {
    name: "img1",
    text: "7 Days of Calm",
    isBig: true,
  },
  {
    name: "img3",
    text: "Mindfulness",
    isBig: false,
  },
  {
    name: "img1",
    text: "7 Days of Calm",
    isBig: true,
  },
  {
    name: "img3",
    text: "Mindfulness",
    isBig: false,
  },
  {
    name: "img1",
    text: "7 Days of Calm",
    isBig: true,
  },
  {
    name: "img3",
    text: "Mindfulness",
    isBig: false,
  },
];
const ImageRight = [
  {
    name: "img2",
    text: "Anxiety Release",
    isBig: true,
  },
  {
    name: "img4",
    isBig: false,
    text: "Sleep Meditation",
  },
  {
    name: "img2",
    text: "Anxiety Release",
    isBig: true,
  },
  {
    name: "img4",
    isBig: false,
    text: "Sleep Meditation",
  },
  {
    name: "img2",
    text: "Anxiety Release",
    isBig: true,
  },
  {
    name: "img4",
    isBig: false,
    text: "Sleep Meditation",
  },
];

const meditate = () => {
  const navigate = useRouter();
  const onPress = (title: string, subtitle: string) => {
    navigate.push(
      `/(tabs)/music?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`,
    );
  };
  return (
    <SafeAvoidingView safeAreaStyle={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Spacer size={100} />
        <MeditateHeader />
        <Spacer size={30} />
        <View
          style={{
            paddingHorizontal: 20,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <PlayCard
            Ill={PlayIll}
            bgColor="#F1DDCF"
            title="Daily Calm"
            titleColor={Colors.textPrimary}
            subtitle="APR 30
          PAUSE PRACTICE"
            subtitleColor={"#5A6175"}
            playBg={Colors.textPrimary}
            playColor="#F0F1F2"
          />
          <View
            style={{
              padding: 20,
              gap: 20,
              flexDirection: "row",
            }}
          >
            <View
              style={{
                gap: 20,
              }}
            >
              {ImageLeft.map((item, index) => (
                <TouchableOpacity
                  onPress={() => onPress(item.text, "Meditate")}
                  key={index}
                  style={{
                    borderRadius: 10,
                  }}
                >
                  <Image
                    source={imageMap[item.name]}
                    style={{
                      borderRadius: 10,
                    }}
                  />
                  <BlurView
                    intensity={70}
                    tint="extraLight"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      // backgroundColor: " rgba(255,255,255,0.4)",
                      width: "100%",
                      padding: 10,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <ThemedText
                      customStyles={{
                        fontSize: 18,
                        color: Colors.background,
                        lineHeight: 1.08 * 18,
                      }}
                      weight="bold"
                    >
                      {item.text}
                    </ThemedText>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>
            <View
              style={{
                gap: 20,
              }}
            >
              {ImageRight.map((item, index) => (
                <TouchableOpacity
                  onPress={() => onPress(item.text, "Meditate")}
                  key={index}
                  style={{
                    borderRadius: 10,
                  }}
                >
                  <Image
                    source={imageMap[item.name]}
                    style={{
                      borderRadius: 10,
                    }}
                  />
                  <BlurView
                    intensity={70}
                    tint="extraLight"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      // backgroundColor: " rgba(255,255,255,0.4)",
                      width: "100%",
                      padding: 10,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <ThemedText
                      customStyles={{
                        fontSize: 18,
                        color: Colors.background,
                        lineHeight: 1.08 * 18,
                      }}
                      weight="bold"
                    >
                      {item.text}
                    </ThemedText>
                  </BlurView>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          {/* <Spacer size={20} /> */}
        </View>
      </ScrollView>
    </SafeAvoidingView>
  );
};

export default meditate;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    paddingBottom: 0,
    marginBottom: 0,
    flex: 1,
    backgroundColor: Colors.background,
  },
});
