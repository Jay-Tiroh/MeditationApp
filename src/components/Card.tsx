import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import ThemedText from "./ThemedText";

type IllustrationProps = {
  width?: number;
  height?: number;
  color?: string;
  style?: object;
};

type CardProps = {
  Ill: React.ComponentType<IllustrationProps>;
  text?: string;
  bgColor?: string;
  color?: string;
  height?: number;
  width?: number;
  textWidth?: number;
};

const Card = ({
  Ill,
  text,
  bgColor,
  color,
  height,
  width,
  textWidth,
}: CardProps) => {
  return (
    <Link href="/(welcome)/reminders">
      <View
        style={{
          backgroundColor: bgColor,
          borderRadius: 10,
          height: height || 210,
          width: width || 176.4,
          alignItems: "center",
        }}
      >
        {Ill && <Ill />}
        {text && (
          <ThemedText
            weight="bold"
            customStyles={{
              color: color,
              padding: 20,
              position: "absolute",
              fontSize: 18,
              lineHeight: 1.08 * 18,
              bottom: 0,
              alignSelf: "flex-start",
              //   width: textWidth || "auto",
              //   textAlign: "left",
            }}
          >
            {text}
          </ThemedText>
        )}
      </View>
    </Link>
  );
};

export default Card;

const styles = StyleSheet.create({});
