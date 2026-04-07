import { TextStyle, ViewStyle } from "react-native";
import { Colors } from "./colors";
import { Fonts } from "./fonts";

type Utility = {
  inputStyle: TextStyle;
  inputStyleWrapper: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
};
export const Utility: Utility = {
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
  title: {
    fontSize: 28,
    lineHeight: 1.081 * 28,
  },
  subtitle: {
    fontSize: 20,
    lineHeight: 1.08 * 20,
    fontFamily: Fonts.light,
  },
};
