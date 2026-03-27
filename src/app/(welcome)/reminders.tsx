import Button from "@/src/components/Button";
import DatePicker from "@/src/components/DatePicker";
import SafeAvoidingView from "@/src/components/SafeAvoidingView";
import Spacer from "@/src/components/Spacer";
import ThemedText from "@/src/components/ThemedText";
import TimePicker from "@/src/components/TimePicker";
import { Colors } from "@/src/constants/colors";
import { Fonts } from "@/src/constants/fonts";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

const reminders = () => {
  return (
    <SafeAvoidingView edges={["top"]} safeAreaStyle={styles.container}>
      <View
        style={{
          gap: 15,
          width: "100%",
        }}
      >
        <View style={{ width: "100%" }}>
          <ThemedText
            weight="bold"
            color="primary"
            customStyles={{
              maxWidth: 260,
              fontSize: 24,
              lineHeight: 1.35 * 24,
            }}
          >
            What time would you like to meditate?
          </ThemedText>
        </View>
        <ThemedText
          customStyles={{
            fontFamily: Fonts.light,
            maxWidth: 325,
          }}
        >
          Any time you can choose but We recommend first thing in th morning.
        </ThemedText>
      </View>
      <Spacer size={30} />
      <TimePicker />
      <Spacer size={30} />
      <View
        style={{
          gap: 15,
          width: "100%",
        }}
      >
        <View style={{ width: "100%" }}>
          <ThemedText
            weight="bold"
            color="primary"
            customStyles={{
              maxWidth: 260,
              fontSize: 24,
              lineHeight: 1.35 * 24,
            }}
          >
            Which day would you like to meditate?
          </ThemedText>
        </View>
        <ThemedText
          customStyles={{
            fontFamily: Fonts.light,
            maxWidth: 320,
          }}
        >
          Everyday is best, but we recommend picking at least five.
        </ThemedText>
      </View>
      <Spacer size={40} />
      <DatePicker />
      <Spacer size={57} />
      <View style={styles.ctaContainer}>
        {/* 5. Wrap your action in handleSubmit */}
        <Button type="faded">
          <ThemedText weight="medium" type="tiny" color="btnTextLight">
            SAVE
          </ThemedText>
        </Button>
        <Link href="/(welcome)/welcome">
          <ThemedText color="primary" type="tiny" weight="medium">
            NO THANKS
          </ThemedText>
        </Link>
      </View>
    </SafeAvoidingView>
  );
};

export default reminders;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 75,
    paddingHorizontal: 20,
  },
  ctaContainer: {
    width: "100%",
    alignItems: "center",
    gap: 20,
  },
});
