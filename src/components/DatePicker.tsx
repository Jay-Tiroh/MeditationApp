import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Colors } from "../constants/colors";
import ThemedText from "./ThemedText";

const Days = [
  {
    label: "SU",
    selected: false,
  },
  {
    label: "M",
    selected: false,
  },
  {
    label: "T",
    selected: false,
  },
  {
    label: "W",
    selected: false,
  },
  {
    label: "TH",
    selected: false,
  },
  {
    label: "F",
    selected: false,
  },
  {
    label: "S",
    selected: false,
  },
];

const DatePicker = () => {
  const [selectedDays, setSelectedDays] = React.useState<string[]>([]);
  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    );
  };
  return (
    <View style={styles.container}>
      {Days.map((day) => (
        <Pressable
          key={day.label}
          style={{
            backgroundColor: selectedDays.includes(day.label)
              ? Colors.textPrimary
              : "transparent",

            borderRadius: "50%",
            borderColor: selectedDays.includes(day.label)
              ? Colors.textPrimary
              : Colors.textSecondary,
            borderWidth: 1,
            // paddingHorizontal: 12,
            // paddingVertical: 8,
            width: 40.75,
            height: 40.75,
            justifyContent: "center",
            alignItems: "center",
          }}
          onPress={() => toggleDay(day.label)}
        >
          <ThemedText
            weight="medium"
            customStyles={{
              fontSize: 14,
              lineHeight: 1.65 * 14,
              color: selectedDays.includes(day.label)
                ? Colors.pickerLight
                : Colors.textSecondary,
              width: "100%",
              textAlign: "center",
            }}
          >
            {day.label}
          </ThemedText>
        </Pressable>
      ))}
    </View>
  );
};

export default DatePicker;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    // paddingVertical: 8,
    alignItems: "center",
    gap: 15,
  },
});
