import { Colors } from "@/src/constants/colors";
import { Fonts } from "@/src/constants/fonts";
import React from "react";
import { StyleSheet, Text, TextProps, TextStyle } from "react-native";

interface ThemedTextProps extends TextProps {
  type?: "regular" | "title" | "tiny";
  weight?: "text" | "bold" | "medium" | "semiBold";
  color?: "primary" | "secondary" | "btnTextLight";
  customStyles?: TextStyle;
  children?: React.ReactNode;
}

const ThemedText = ({
  type = "regular",
  weight = "text",
  color = "secondary",
  customStyles,
  children,
  ...otherProps
}: ThemedTextProps) => {
  const style = styles[type];
  const weightStyle = styles[weight];
  const colorStyle = styles[color];

  return (
    <Text
      style={[style, weightStyle, colorStyle, customStyles]}
      {...otherProps}
    >
      {children}
    </Text>
  );
};

export default ThemedText;

const styles = StyleSheet.create({
  text: {
    fontFamily: Fonts.roman,
  },
  medium: {
    fontFamily: Fonts.medium,
  },
  semiBold: {
    fontFamily: Fonts.heavy,
  },
  bold: {
    fontFamily: Fonts.bold,
  },

  regular: {
    fontSize: 16,
    lineHeight: 1.65 * 16,
  },
  title: {
    fontSize: 30,
    lineHeight: 1.35 * 30,
  },
  tiny: {
    fontSize: 14,
    lineHeight: 1.08 * 14,
    letterSpacing: 0.05 * 14,
  },

  primary: {
    color: Colors.textPrimary,
  },
  secondary: {
    color: Colors.textSecondary,
  },

  btnTextLight: {
    color: Colors.btnTextLight,
  },
});
