import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import React from "react";
import { ImageBackground, ScrollView, StyleSheet, View } from "react-native";

import ReduceAnxietyIll from "@/assets/images/anxiety.svg";
import PersonalGrowthIll from "@/assets/images/growth.svg";
import IncreaseHappinessIll from "@/assets/images/happiness.svg";
import ImprovePerformanceIll from "@/assets/images/performance.svg";
import ProductivityIll from "@/assets/images/productivity.svg";
import ReduceStressIll from "@/assets/images/reduce-stress.svg";
import BetterSleepIll from "@/assets/images/sleep.svg";
import Card from "@/components/Card";
import Spacer from "@/components/general/Spacer";

type IllustrationProps = {
  width?: number;
  height?: number;
  color?: string;
  style?: object;
};

type Topic = {
  ill: React.ComponentType<IllustrationProps>;
  text?: string;
  bgColor?: string;
  color?: string;
  width?: number;
  height?: number;
};

const TopicsLeft: Topic[] = [
  {
    ill: ReduceStressIll,
    text: "Reduce Stress",
    bgColor: "#8E97FB", // purple
    color: "#FEF9F3",
  },

  {
    ill: IncreaseHappinessIll,
    text: "Increase Happiness",
    bgColor: "#FEB18F", // yellow-orange
    color: Colors.textPrimary,
  },
  {
    ill: PersonalGrowthIll,
    text: "Personal Growth",
    bgColor: "#6CB28E", // green
    color: "#FFECCC",
  },
  {
    ill: ReduceStressIll,
    text: "Reduce Stress`",
    bgColor: "#8E97FB", // purple
    color: "#FEF9F3",
  },
];

const TopicsRight: Topic[] = [
  {
    ill: ImprovePerformanceIll,
    text: "Improve Performance",
    bgColor: "#FA6E5A", // orange
    color: "#fff",
  },
  {
    ill: ReduceAnxietyIll,
    text: "Reduce Anxiety",
    bgColor: "#FFCF86", // cream
    color: Colors.textPrimary,
  },

  {
    ill: BetterSleepIll,
    text: "Better Sleep",
    bgColor: Colors.textPrimary,
    color: Colors.textGrey,
  },
  {
    ill: ProductivityIll,
    text: "Boost Productivity",
    bgColor: "#D9A5B5", // pink
    color: Colors.textPrimary,
  },
];

const chooseTopic = () => {
  return (
    <SafeAvoidingView edges={["top"]} safeAreaStyle={styles.container}>
      <ImageBackground
        source={require("@/assets/images/choose-topic-bg.png")}
        style={styles.image}
      >
        <View style={styles.wrapper}>
          <View
            style={{
              gap: 15,
              width: "100%",
              paddingHorizontal: 20,
              paddingBottom: 20,
            }}
          >
            <View style={{ width: "100%" }}>
              <ThemedText type="title" weight="bold" color="primary">
                What brings you
              </ThemedText>
              <ThemedText
                type="title"
                color="primary"
                customStyles={{
                  fontFamily: Fonts.light,
                }}
              >
                to Silent Moon?
              </ThemedText>
            </View>
            <ThemedText
              customStyles={{
                fontFamily: Fonts.light,
                maxWidth: 320,
                fontSize: 20,
              }}
            >
              choose a topic to focuse on:
            </ThemedText>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.cardColumn}>
              {TopicsLeft.map((topic, index) => (
                <Card
                  key={topic.text}
                  Ill={topic.ill}
                  text={topic.text}
                  bgColor={topic.bgColor}
                  color={topic.color}
                  height={index % 2 === 0 ? 210 : 167}
                />
              ))}
            </View>
            <View style={styles.cardColumn}>
              {TopicsRight.map((topic, index) => (
                <Card
                  key={topic.text}
                  Ill={topic.ill}
                  text={topic.text}
                  bgColor={topic.bgColor}
                  color={topic.color}
                  height={index % 2 === 0 ? 167 : 210}
                />
              ))}
            </View>
          </ScrollView>
        </View>
        <Spacer size={20} />
      </ImageBackground>
    </SafeAvoidingView>
  );
};

export default chooseTopic;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,

    backgroundColor: Colors.background,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    justifyContent: "center",
  },
  wrapper: {
    width: "100%",
    height: "100%",
    paddingTop: 75,
    alignItems: "center",
  },

  scrollContent: {
    paddingHorizontal: 20,
    gap: 20,
    flexDirection: "row",
    paddingBottom: 20,
  },
  cardColumn: {
    gap: 20,
  },
});
