import PlayIll from "@/assets/images/home-play-ill.svg";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import CourseCards from "@/components/tabs/CourseCards";
import PlayCard from "@/components/tabs/PlayCard";
import { Colors } from "@/constants/colors";
import { Utility } from "@/constants/utility";
import React from "react";

import FocusIll from "@/assets/images/focus-ill2.svg";
import HappinessIll from "@/assets/images/happiness-ill.svg";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

const items = [
  {
    name: "Focus",
    desc: "MEDITATION • 3-10 MIN",
    Ill: FocusIll,
  },
  {
    name: "Happiness",
    desc: "MEDITATION • 3-10 MIN",
    Ill: HappinessIll,
  },
  {
    name: "Focus",
    desc: "MEDITATION • 3-10 MIN",
    Ill: FocusIll,
  },
  {
    name: "Happiness",
    desc: "MEDITATION • 3-10 MIN",
    Ill: HappinessIll,
  },
];

const home = () => {
  const navigate = useRouter();
  const onPress = (title: string, subtitle: string) => {
    navigate.push(
      `/(tabs)/music?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`,
    );
  };
  return (
    <SafeAvoidingView edges={["top"]} safeAreaStyle={styles.container}>
      {/* <ScrollView showsVerticalScrollIndicator={false}> */}
      <View style={{ gap: 10, paddingHorizontal: 20 }}>
        <ThemedText color="primary" weight="bold" customStyles={Utility.title}>
          Good Morning, Afsar
        </ThemedText>
        <ThemedText customStyles={Utility.subtitle}>
          We Wish you have a good day
        </ThemedText>
      </View>
      <Spacer size={30} />
      <CourseCards />
      <Spacer size={30} />
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <PlayCard
          Ill={PlayIll}
          bgColor={Colors.playBg1}
          title="Daily Thought"
          titleColor={Colors.background}
          subtitleColor={Colors.textGrey}
          subtitle="MEDITATION
            3-10 MIN"
          playBg={Colors.background}
          playColor={Colors.textPrimary}
        />
      </View>
      <Spacer size={40} />

      <ThemedText
        weight="medium"
        color="primary"
        customStyles={{
          fontSize: 24,
          lineHeight: 1.08 * 24,
          paddingHorizontal: 20,
        }}
      >
        Recomended for you
      </ThemedText>

      <Spacer size={20} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          gap: 20,
        }}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            onPress={() => {
              onPress(item.name, item.desc);
            }}
            key={index}
            style={{ gap: 10 }}
          >
            <item.Ill height={114} width={162} />
            <View>
              <ThemedText
                weight="bold"
                color="primary"
                customStyles={{
                  lineHeight: 1.08 * 18,
                  fontSize: 18,
                }}
              >
                {item.name}
              </ThemedText>
              <ThemedText
                weight="medium"
                customStyles={{
                  fontSize: 11,
                  lineHeight: 1.08 * 11,
                  letterSpacing: 0.05,
                }}
              >
                {item.desc}
              </ThemedText>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {/* </ScrollView> */}
    </SafeAvoidingView>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    paddingBottom: 10,
    flex: 1,
    backgroundColor: Colors.background,
  },
});
