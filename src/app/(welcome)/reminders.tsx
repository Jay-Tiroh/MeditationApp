import DatePicker from "@/components/DatePicker";
import Button from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import TimePicker from "@/components/TimePicker";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import { Link } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

const hours = Array.from({ length: 12 }, (_, i) => String(i + 1));
const minutes = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
);
const periods = ["AM", "PM"];

const reminders = () => {
  const [hour, setHour] = useState("8");
  const [minute, setMinute] = useState("30");
  const [period, setPeriod] = useState("PM");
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
      <View style={styles.timePicker}>
        <TimePicker items={hours} selectedValue={hour} onChange={setHour} />
        <TimePicker
          items={minutes}
          selectedValue={minute}
          onChange={setMinute}
        />
        <TimePicker
          items={periods}
          selectedValue={period}
          onChange={setPeriod}
          infinite={false}
        />
      </View>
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
        <Button type="faded" action={"/(tabs)/home"}>
          <ThemedText weight="medium" type="tiny" color="btnTextLight">
            SAVE
          </ThemedText>
        </Button>
        <Link href="/(tabs)/home">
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
  timePicker: {
    flexDirection: "row",
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#F5F5F9",
    justifyContent: "center",
  },
});
