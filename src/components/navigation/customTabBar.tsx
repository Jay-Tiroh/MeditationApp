import HomeIcon from "@/assets/images/home.svg";
import MeditateIcon from "@/assets/images/meditate.svg";
import SleepIcon from "@/assets/images/moon.svg";
import MusicIcon from "@/assets/images/music.svg";
import ProfileIcon from "@/assets/images/profile.svg";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { useUser } from "@/context/UserContext";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SvgProps } from "react-native-svg";

type TabConfig = {
  name: string;
  icon: React.FC<SvgProps>;
  activeIcon: React.FC<SvgProps>;
  label: string;
};

type TabBarProps = {
  state: BottomTabBarProps["state"];
  navigation: BottomTabBarProps["navigation"];
  theme: "light" | "dark";
};

export default function CustomTabBar({
  state,
  navigation,
  theme = "light",
}: TabBarProps) {
  const { user } = useUser();
  const username = user?.username?.slice(0, 8) ?? "Jethro";

  const TAB_CONFIG: TabConfig[] = [
    { name: "index", icon: HomeIcon, activeIcon: HomeIcon, label: "Home" },
    { name: "sleep", icon: SleepIcon, activeIcon: SleepIcon, label: "Sleep" },
    {
      name: "meditate",
      icon: MeditateIcon,
      activeIcon: MeditateIcon,
      label: "Meditate",
    },
    {
      name: "music",
      icon: MusicIcon,
      activeIcon: MusicIcon,
      label: "Music",
    },
    {
      name: "profile",
      icon: ProfileIcon,
      activeIcon: ProfileIcon,
      label: username,
    },
  ];
  const insets = useSafeAreaInsets();

  const lightPalette = {
    background: Colors.background,
    activeTint: Colors.background,
    activeLabel: Colors.textPurple,
    inactiveTint: Colors.faintPurple,
    borderColor: "rgba(0,0,0,0.12)",
  };

  const darkPalette = {
    background: Colors.backgroundBlue,
    activeTint: Colors.grey150,
    activeLabel: Colors.grey150,
    inactiveTint: Colors.grey500,
    borderColor: "transparent",
  };

  const palette = theme === "light" ? lightPalette : darkPalette;

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: insets.bottom || 12,
          backgroundColor: palette.background,
          borderTopWidth: 1,
          borderTopColor: palette.borderColor,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const config = TAB_CONFIG[index];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[styles.tab, isFocused && styles.tabActive]}
            activeOpacity={0.7}
          >
            <View
              style={{
                width: 46,
                height: 46,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: isFocused ? Colors.textPurple : "transparent",
                borderRadius: 18,
                overflow: "hidden",
              }}
            >
              <config.icon
                width={22}
                height={22}
                color={isFocused ? palette.activeTint : palette.inactiveTint}
                stroke="none"
              />
            </View>
            <ThemedText
              type="tiny"
              weight="medium"
              customStyles={{
                color: isFocused ? palette.activeLabel : palette.inactiveTint,
                marginTop: 4,
              }}
            >
              {config.label}
            </ThemedText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
    borderRadius: 12,
  },
  tabActive: {},
});
