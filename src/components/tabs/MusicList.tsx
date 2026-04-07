import { Colors } from "@/constants/colors";
import { SleepMusicData } from "@/constants/data";
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import ThemedText from "../general/ThemedText";

const MusicList = ({
  number,
  navType = "push",
}: {
  number?: number;
  navType?: string;
}) => {
  const SleepMusicSrcMap = {
    sleep1: require("@/assets/images/sleep1.png"),
    sleep2: require("@/assets/images/sleep2.png"),
    sleep3: require("@/assets/images/sleep3.png"),
    sleep4: require("@/assets/images/sleep4.png"),
  };
  const navigation = useRouter();
  const handlePress = (title: string) => {
    navType === "push"
      ? navigation.push(
          `/(tabs)/sleep/options?title=${encodeURIComponent(title)}`,
        )
      : navigation.replace(
          `/(tabs)/sleep/options?title=${encodeURIComponent(title)}`,
        );
  };
  const arr = number ? SleepMusicData.slice(0, number) : SleepMusicData;
  return (
    <View
      style={{
        flexDirection: "row",
        width: "100%",
        height: "100%",
        // justifyContent: "space-between",
        paddingHorizontal: 15,
        marginTop: 30,
        flexWrap: "wrap",
        gap: 20,
      }}
    >
      {arr.map((item, index) => (
        <TouchableOpacity
          onPress={() => handlePress(item.title)}
          key={index}
          style={{ gap: 6 }}
        >
          <Image source={SleepMusicSrcMap[item.src]} height={123} width={177} />
          <View>
            <ThemedText
              weight="bold"
              customStyles={{
                lineHeight: 1.08 * 18,
                fontSize: 18,
                color: Colors.grey150,
              }}
            >
              {item.title}
            </ThemedText>
            <ThemedText
              weight="medium"
              customStyles={{
                fontSize: 11,
                lineHeight: 1.08 * 11,
                letterSpacing: 0.05,
                color: Colors.grey500,
              }}
            >
              {item.details}
            </ThemedText>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default MusicList;

const styles = StyleSheet.create({});
