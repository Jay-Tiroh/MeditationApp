import CustomTabBar from "@/components/navigation/customTabBar";
import { Tabs } from "expo-router";

type TabItem = {
  name: string;
  options: React.ComponentProps<typeof Tabs.Screen>["options"];
};

const TABS: TabItem[] = [
  {
    name: "home",
    options: {
      headerShown: false,
    },
  },
  {
    name: "sleep",
    options: {
      headerShown: false,
    },
  },
  {
    name: "meditate",
    options: {
      headerShown: false,
    },
  },
  {
    name: "music",
    options: {
      headerShown: false,
    },
  },
  {
    name: "profile",
    options: {
      headerShown: false,
    },
  },
];

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => {
        const currentRoute = props.state.routes[props.state.index];

        const homeState =
          currentRoute?.name === "home" ? currentRoute.state : null;
        const homeIndex = homeState?.index ?? 0;
        const isInsideHome = homeIndex > 0;

        // For sleep folder — get the active sleep screen name
        const sleepState =
          currentRoute?.name === "sleep" ? currentRoute.state : null;
        const sleepIndex = sleepState?.index ?? 0;
        const sleepRoutes = sleepState?.routes ?? [];
        const activeSleepScreen = sleepRoutes[sleepIndex]?.name;

        // Screens inside sleep that should hide the tab bar
        const sleepScreensWithoutTab = ["index", "options", "music"];
        const shouldHideSleepTab =
          currentRoute?.name === "sleep" &&
          // if state hasn't initialized yet, we're on index — hide by default
          (!sleepState || sleepScreensWithoutTab.includes(activeSleepScreen));

        const isMusic = currentRoute?.name === "music";

        if (isInsideHome || isMusic || shouldHideSleepTab) return null;

        return (
          <CustomTabBar
            theme={currentRoute?.name === "sleep" ? "dark" : "light"}
            {...props}
          />
        );
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={tab.options} />
      ))}
    </Tabs>
  );
}
