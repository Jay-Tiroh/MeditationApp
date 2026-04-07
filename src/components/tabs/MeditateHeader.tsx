import All from "@/assets/images/all.svg";
import Anxious from "@/assets/images/anxious.svg";
import My from "@/assets/images/heart.svg";
import Kids from "@/assets/images/kid.svg";
import Sleep from "@/assets/images/sleep-moon.svg";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import React from "react";
import { StyleSheet, View } from "react-native";

import { TouchableOpacity } from "react-native";
import { SvgProps } from "react-native-svg";

type TabConfig = {
  label: string;
  icon: React.FC<SvgProps>;
};

const tabs: TabConfig[] = [
  { label: "All", icon: All },
  { label: "My", icon: My },
  { label: "Anxious", icon: Anxious },
  { label: "Sleep", icon: Sleep },
  { label: "Kids", icon: Kids },
];
const MeditateHeader = ({
  isDarkMode = false,
  title = "Meditate",
  subtitle = "we can learn how to recognize when our minds are doing their normal everyday acrobatics.",
}: {
  isDarkMode?: boolean;
  title?: string;
  subtitle?: string;
}) => {
  const [selectedTab, setSelectedTab] = React.useState("All");
  const DarkVars = {
    title: Colors.grey150,
    subtitle: Colors.secondary,
    tabActiveBg: Colors.textPurple,
    tabInactiveBg: Colors.grey450,
    tabActiveText: Colors.grey150,
    tabInactiveText: Colors.grey500,
    tabIcon: Colors.grey150,
    tabActiveIcon: Colors.background,
  };
  const LightVars = {
    title: Colors.textPrimary,
    subtitle: Colors.grey550,
    tabActiveBg: Colors.textPurple,
    tabInactiveBg: Colors.grey550,
    tabActiveText: Colors.textPrimary,
    tabInactiveText: Colors.grey550,
    tabIcon: Colors.background,
    tabActiveIcon: Colors.background,
  };
  const vars = isDarkMode ? DarkVars : LightVars;

  return (
    <View
      style={{
        gap: 34,
      }}
    >
      <View style={{ gap: 15, paddingHorizontal: 20, alignItems: "center" }}>
        <ThemedText
          weight="bold"
          customStyles={{
            fontSize: 28,
            lineHeight: 1.08 * 28,
            color: vars.title,
          }}
        >
          {title}
        </ThemedText>
        <ThemedText
          customStyles={{
            fontSize: 16,
            lineHeight: 1.35 * 16,
            color: vars.subtitle,
            maxWidth: 340,
            textAlign: "center",
          }}
        >
          {subtitle}
        </ThemedText>
      </View>

      {/* Filter Tabs */}
      <View style={{ flexDirection: "row", paddingHorizontal: 20, gap: 20 }}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.label}
            onPress={() => setSelectedTab(tab.label)}
            style={[styles.tab, selectedTab === tab.label && styles.tabActive]}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 65,
                height: 65,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor:
                  selectedTab === tab.label
                    ? vars.tabActiveBg
                    : vars.tabInactiveBg,
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <tab.icon
                width={22}
                height={22}
                color={
                  selectedTab === tab.label ? vars.tabActiveIcon : vars.tabIcon
                }
                stroke="none"
              />
            </View>
            <ThemedText
              weight="medium"
              customStyles={{
                color:
                  selectedTab === tab.label
                    ? vars.tabActiveText
                    : vars.tabInactiveText,
                lineHeight: 1.08 * 16,
              }}
            >
              {tab.label}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default MeditateHeader;

const styles = StyleSheet.create({
  tab: {
    // flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    borderRadius: 25,
    gap: 8,
    // marginHorizontal: 4,
  },
  tabActive: {},
});
