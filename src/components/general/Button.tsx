import { Colors } from "@/constants/colors";
import { Href, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";

type ButtonProps = {
  children: React.ReactNode;
  type?: "primary" | "faded" | "secondary";
  customStyles?: ViewStyle | ViewStyle[];
  action?: Href | (() => void);
  disabled?: boolean;
};

const Button = ({
  children,
  type = "primary",
  customStyles,
  action,
  disabled = false,
}: ButtonProps) => {
  const router = useRouter();

  const handlePress = () => {
    if (disabled) return;
    if (typeof action === "function") {
      action();
    } else if (action) {
      router.push(action);
    }
  };

  const buttonTypeStyle = {
    primary: styles.buttonPri,
    faded: styles.buttonFaded,
    secondary: styles.buttonSec,
  }[type];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        buttonTypeStyle,
        disabled && styles.buttonDisabled,
        Array.isArray(customStyles) ? customStyles : [customStyles],
        pressed && !disabled && { opacity: 0.7 },
      ]}
      onPress={handlePress}
    >
      {children}
    </Pressable>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    height: 63,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 38,
    width: "100%",
  },
  buttonPri: {
    backgroundColor: Colors.buttonPrimary,
  },
  buttonFaded: {
    backgroundColor: Colors.buttonFadedPrimary,
  },
  buttonSec: {
    backgroundColor: Colors.buttonSecondary,
  },
  buttonDisabled: {
    opacity: 0.8,
  },
});
