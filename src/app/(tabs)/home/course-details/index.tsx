import Ill from "@/assets/images/course-ill.svg";
import Headphone from "@/assets/images/headphone.svg";
import Like from "@/assets/images/red-heart.svg";
import Button from "@/components/general/Button";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import CustomHeader from "@/components/navigation/CustomHeader";
import { Colors } from "@/constants/colors";
import { Fonts } from "@/constants/fonts";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Stack, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const sessions = [
  { id: "1", name: "Focus Attention", time: "10 MIN" },
  { id: "2", name: "Body Scan", time: "5 MIN" },
  { id: "3", name: "Making Happiness", time: "3 MIN" },
  { id: "4", name: "Deep Breathing", time: "7 MIN" },
  { id: "5", name: "Loving Kindness", time: "12 MIN" },
  { id: "6", name: "Mindful Walking", time: "15 MIN" },
  { id: "7", name: "Visualization", time: "8 MIN" },
  { id: "8", name: "Gratitude Reflection", time: "6 MIN" },
  { id: "9", name: "Sleep Wind Down", time: "20 MIN" },
  { id: "10", name: "Morning Clarity", time: "5 MIN" },
  { id: "11", name: "Stress Release", time: "9 MIN" },
  { id: "12", name: "Inner Peace", time: "11 MIN" },
  { id: "13", name: "Mindful Eating", time: "6 MIN" },
  { id: "14", name: "Anxiety Relief", time: "14 MIN" },
  { id: "15", name: "Self Compassion", time: "8 MIN" },
  { id: "16", name: "Energy Boost", time: "4 MIN" },
  { id: "17", name: "Evening Unwind", time: "18 MIN" },
  { id: "18", name: "Mindful Journaling", time: "10 MIN" },
  { id: "19", name: "Breath Awareness", time: "7 MIN" },
  { id: "20", name: "Deep Relaxation", time: "25 MIN" },
];

const { width } = Dimensions.get("window");

const index = () => {
  const [selectedId, setSelectedId] = useState("1");
  const [selectedNarrator, setSelectedNarrator] = useState("male");

  const [activePage, setActivePage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const handleScroll = (e: any) => {
    const page = Math.round(e.nativeEvent.contentOffset.x / width);
    setActivePage(page);
  };

  const navigate = useRouter();
  const onPress = (title: string, subtitle: string) => {
    navigate.push(
      `/(tabs)/music?title=${encodeURIComponent(title)}&subtitle=${encodeURIComponent(subtitle)}`,
    );
  };
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          header: () => (
            <CustomHeader goBackBGColor={true} goBack={true} rightBtn={true} />
          ),
        }}
      />
      <View style={styles.wrapper}>
        {/* <HeroicComponent Ill={Ill} /> */}
        <Ill width={"100%"} height={414} style={styles.ill} />
        <SafeAvoidingView edges={["bottom"]} safeAreaStyle={styles.container}>
          <View
            style={{
              paddingHorizontal: 20,
              gap: 15,
            }}
          >
            <ThemedText
              color="primary"
              weight="bold"
              customStyles={{
                fontSize: 34,
                lineHeight: 1.081 * 34,
              }}
            >
              Happy Morning
            </ThemedText>
            <ThemedText type="tiny" weight="medium">
              COURSE
            </ThemedText>
            <ThemedText
              customStyles={{
                fontFamily: Fonts.light,
                lineHeight: 1.45 * 16,
                maxWidth: 320,
              }}
            >
              Ease the mind into a restful night’s sleep with these deep,
              amblent tones.
            </ThemedText>
          </View>
          <Spacer size={30} />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingHorizontal: 20,
              alignItems: "center",
              width: "80%",
              maxWidth: 400,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <Like color={"#FF84A2"} />
              <ThemedText
                weight="medium"
                type="tiny"
                customStyles={{
                  letterSpacing: 0,
                }}
              >
                24.234 Favorites
              </ThemedText>
            </View>
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <Headphone color={"#67C8C1"} />
              <ThemedText
                weight="medium"
                type="tiny"
                customStyles={{
                  letterSpacing: 0,
                }}
              >
                34.234 Listening
              </ThemedText>
            </View>
          </View>
          <Spacer size={40} />

          <View>
            <ThemedText
              weight="bold"
              color="primary"
              customStyles={{
                fontSize: 20,
                lineHeight: 1.08 * 20,
                paddingHorizontal: 20,
              }}
            >
              Pick a Narrator
            </ThemedText>

            <Spacer size={25} />
            <View
              style={{
                flexDirection: "row",
                gap: 10,
                paddingHorizontal: 20,
                alignItems: "center",
                justifyContent: "space-between",
                width: "80%",
                maxWidth: 400,
              }}
            >
              <View
                style={{
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <ThemedText
                  weight="medium"
                  customStyles={{
                    lineHeight: 1.65 * 16,
                    letterSpacing: 0.05,
                    color:
                      selectedNarrator === "male"
                        ? Colors.textPurple
                        : Colors.textSecondary,
                  }}
                >
                  MALE VOICE
                </ThemedText>

                <View
                  style={{
                    height: 4,
                    width: 47,
                    borderRadius: 4,
                    backgroundColor: Colors.textPurple,
                    opacity: activePage === 0 ? 1 : 0,
                  }}
                />
              </View>

              <View
                style={{
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <ThemedText
                  weight="medium"
                  customStyles={{
                    lineHeight: 1.65 * 16,
                    letterSpacing: 0.05,
                    color:
                      selectedNarrator === "female"
                        ? Colors.textPurple
                        : Colors.textSecondary,
                  }}
                >
                  FEMALE VOICE
                </ThemedText>
                <View
                  style={{
                    height: 4,
                    width: 47,
                    borderRadius: 4,
                    backgroundColor: Colors.textPurple,
                    opacity: activePage === 1 ? 1 : 0,
                  }}
                />
              </View>
            </View>

            <View style={{}}>
              <View>
                {/* Custom Indicator */}
                <View
                  style={{
                    width: "100%",
                    borderBottomColor: Colors.grey300,
                    borderBottomWidth: 1,
                    paddingHorizontal: 50,
                    flexDirection: "row",
                  }}
                ></View>
                <Spacer size={40} />
                {/* ScrollView */}
                <ScrollView
                  ref={scrollRef}
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  onMomentumScrollEnd={handleScroll}
                >
                  {/* Page 1 */}
                  <View style={{ width }}>
                    <FlatList
                      data={sessions}
                      keyExtractor={(item) => item.id}
                      contentContainerStyle={{ gap: 40 }}
                      renderItem={({ item }) => {
                        const isSelected = item.id === selectedId;
                        return (
                          <TouchableOpacity
                            style={{
                              paddingHorizontal: 20,
                              gap: 20,
                              flexDirection: "row",
                            }}
                            onPress={() => setSelectedId(item.id)}
                          >
                            <Button
                              action={() =>
                                onPress(item.name, "Male Narration")
                              }
                              customStyles={[
                                isSelected
                                  ? {
                                      width: 40,
                                      height: 40,
                                      borderRadius: "50%",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      paddingVertical: 0,
                                    }
                                  : {
                                      width: 40,
                                      height: 40,
                                      borderRadius: "50%",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      paddingVertical: 0,
                                      backgroundColor: Colors.background,
                                      borderColor: Colors.secondary,
                                      padding: 0,
                                      borderWidth: 1,
                                    },
                              ]}
                            >
                              <FontAwesome5
                                name="play"
                                size={12}
                                color={
                                  isSelected
                                    ? Colors.btnTextLight
                                    : Colors.secondary
                                }
                              />
                            </Button>
                            <View>
                              <ThemedText color="primary" weight="medium">
                                {item.name}
                              </ThemedText>
                              <ThemedText
                                weight="medium"
                                customStyles={{
                                  fontSize: 11,
                                  letterSpacing: 0.05,
                                  lineHeight: 1.08 * 11,
                                }}
                              >
                                {item.time}
                              </ThemedText>
                            </View>
                          </TouchableOpacity>
                        );
                      }}
                    />
                  </View>

                  {/* Page 2 */}
                  <View style={{ width }}>
                    <FlatList
                      data={sessions}
                      keyExtractor={(item) => item.id}
                      contentContainerStyle={{ gap: 40 }}
                      renderItem={({ item }) => {
                        const isSelected = item.id === selectedId;
                        return (
                          <TouchableOpacity
                            style={{
                              paddingHorizontal: 20,
                              gap: 20,
                              flexDirection: "row",
                            }}
                            onPress={() => setSelectedId(item.id)}
                          >
                            <Button
                              action={() =>
                                onPress(item.name, "Female Narration")
                              }
                              customStyles={[
                                isSelected
                                  ? {
                                      width: 40,
                                      height: 40,
                                      borderRadius: "50%",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      paddingVertical: 0,
                                    }
                                  : {
                                      width: 40,
                                      height: 40,
                                      borderRadius: "50%",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      paddingVertical: 0,
                                      backgroundColor: Colors.background,
                                      borderColor: Colors.secondary,
                                      padding: 0,
                                      borderWidth: 1,
                                    },
                              ]}
                            >
                              <FontAwesome5
                                name="play"
                                size={12}
                                color={
                                  isSelected
                                    ? Colors.btnTextLight
                                    : Colors.secondary
                                }
                              />
                            </Button>
                            <View>
                              <ThemedText color="primary" weight="medium">
                                {item.name}
                              </ThemedText>
                              <ThemedText
                                weight="medium"
                                customStyles={{
                                  fontSize: 11,
                                  letterSpacing: 0.05,
                                  lineHeight: 1.08 * 11,
                                }}
                              >
                                {item.time}
                              </ThemedText>
                            </View>
                          </TouchableOpacity>
                        );
                      }}
                    />
                  </View>
                </ScrollView>
              </View>
            </View>
          </View>
        </SafeAvoidingView>
      </View>
    </>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    paddingBottom: 10,
    flex: 1,
    backgroundColor: Colors.background,
  },

  wrapper: {
    padding: 0,
    paddingBottom: 10,
    // flex: 1,
    height: "100%",
    backgroundColor: Colors.background,
    alignItems: "center",
    width: "100%",
  },
  ill: {
    marginTop: -50,
  },
});
