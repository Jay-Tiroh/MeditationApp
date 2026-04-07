import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";

export function DarkGradientOverlay() {
  return (
    <LinearGradient
      colors={["transparent", "rgba(3, 23, 76, 0.95)"]}
      locations={[0.9, 1]}
      style={StyleSheet.absoluteFillObject}
      pointerEvents="none"
    />
  );
}
