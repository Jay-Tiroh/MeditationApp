import { TextStyle, ViewStyle } from "react-native";
import { Colors } from "./colors";

export const Utility: { inputStyle: TextStyle; inputStyleWrapper: ViewStyle } =
  {
    inputStyle: {
      backgroundColor: Colors.inputBackground,
      width: "100%",
      borderColor: Colors.secondary,
      borderWidth: 0.15,
      color: Colors.textPrimary,
      borderRadius: 15,
      height: 63,
      paddingHorizontal: 20,
    },
    inputStyleWrapper: {
      backgroundColor: Colors.inputBackground,
      width: "100%",
      borderColor: Colors.secondary,
      borderWidth: 0.15,
      borderRadius: 15,
      height: 63,
      paddingHorizontal: 20,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
  };
