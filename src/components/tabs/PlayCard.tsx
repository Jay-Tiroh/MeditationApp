import Button from "@/components/general/Button";
import ThemedText from "@/components/general/ThemedText";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
type PlayCardProps = {
  titleColor?: string;
  title: string;
  subtitle: string;
  subtitleColor?: string;
  bgColor?: string;
  Ill: React.ComponentType<{
    width?: number | string;
    height?: number | string;
    preserveAspectRatio?: string;
    style?: object;
  }>;
  playBg?: string;
  playColor?: string;
};

const PlayCard = ({
  titleColor,
  title,
  subtitle,
  subtitleColor,
  bgColor,
  Ill,
  playBg,
  playColor,
}: PlayCardProps) => {
  const navigate = useRouter();
  const onPress = (title: string, subtitle: string) => {
    navigate.push(
      `/(tabs)/music?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`,
    );
  };
  return (
    <View
      style={{
        backgroundColor: bgColor,
        borderRadius: 10,
        padding: 20,
        height: 95,
        width: "100%",
        maxWidth: 420,
        overflow: "hidden",
      }}
    >
      <Ill
        style={styles.ill}
        width={420}
        height={95}
        preserveAspectRatio="none"
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          height: "100%",
          justifyContent: "space-between",
        }}
      >
        <View style={{ gap: 10 }}>
          <ThemedText
            weight="bold"
            customStyles={{
              color: titleColor,
              fontSize: 18,
              lineHeight: 1.08 * 18,
            }}
          >
            {title}
          </ThemedText>
          <ThemedText
            weight="medium"
            customStyles={{
              color: subtitleColor,
              fontSize: 11,
              lineHeight: 1.08 * 11,
              letterSpacing: 0.05 * 11,
            }}
          >
            {subtitle}
          </ThemedText>
        </View>

        <Button
          customStyles={{
            backgroundColor: playBg,
            width: 40,
            height: 40,
            borderRadius: "50%",
            justifyContent: "center",
            alignItems: "center",
          }}
          action={() => onPress(title, subtitle)}
        >
          <FontAwesome5 name="play" size={12} color={playColor} />
        </Button>
      </View>
    </View>
  );
};

export default PlayCard;

const styles = StyleSheet.create({
  ill: {
    position: "absolute",
    top: 0,
    left: 0,
    // resizeMode: "stretch",
    // width: ,
  },
});
