import CustomHeader from "@/components/navigation/CustomHeader";
import { UserProvider } from "@/context/UserContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "HelveticaNeue-Bold": require("@/assets/fonts/HelveticaNeueBold.otf"),
    "HelveticaNeue-Light": require("@/assets/fonts/HelveticaNeueLight.otf"),
    "HelveticaNeue-Medium": require("@/assets/fonts/HelveticaNeueMedium.otf"),
    "HelveticaNeue-Roman": require("@/assets/fonts/HelveticaNeueRoman.otf"),
    "AGaramondPro-Bold": require("@/assets/fonts/AGaramondPro-Bold.otf"),
    "AGaramondPro-BoldItalic": require("@/assets/fonts/AGaramondPro-BoldItalic.otf"),
    "AGaramondPro-Italic": require("@/assets/fonts/AGaramondPro-Italic.otf"),
    "AGaramondPro-Regular": require("@/assets/fonts/AGaramondPro-Regular.otf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  const Screens = [
    {
      name: "(tabs)",
      options: { headerShown: false },
    },
    {
      name: "index",
      options: {
        headerTransparent: true,
        header: () => <CustomHeader logo={true} />,
      },
    },
    {
      name: "(auth)",
      options: { headerShown: false },
    },
    {
      name: "(welcome)",
      options: { headerShown: false },
    },
  ];

  return (
    <UserProvider>
      <Stack>
        {Screens.map((screen) => (
          <Stack.Screen
            key={screen.name}
            name={screen.name}
            options={screen.options}
          />
        ))}
      </Stack>
    </UserProvider>
  );
}
