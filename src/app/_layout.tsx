import CustomHeader from "@/src/components/CustomHeader";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "HelveticaNeue-Black": require("@/assets/fonts/HelveticaNeueBlack.otf"),
    "HelveticaNeue-BlackItalic": require("@/assets/fonts/HelveticaNeueBlackItalic.otf"),
    "HelveticaNeue-Bold": require("@/assets/fonts/HelveticaNeueBold.otf"),
    "HelveticaNeue-BoldItalic": require("@/assets/fonts/HelveticaNeueBoldItalic.otf"),
    "HelveticaNeue-Heavy": require("@/assets/fonts/HelveticaNeueHeavy.otf"),
    "HelveticaNeue-HeavyItalic": require("@/assets/fonts/HelveticaNeueHeavyItalic.otf"),
    "HelveticaNeue-Italic": require("@/assets/fonts/HelveticaNeueItalic.ttf"),
    "HelveticaNeue-Light": require("@/assets/fonts/HelveticaNeueLight.otf"),
    "HelveticaNeue-LightItalic": require("@/assets/fonts/HelveticaNeueLightItalic.otf"),
    "HelveticaNeue-Medium": require("@/assets/fonts/HelveticaNeueMedium.otf"),
    "HelveticaNeue-MediumItalic": require("@/assets/fonts/HelveticaNeueMediumItalic.otf"),
    "HelveticaNeue-Roman": require("@/assets/fonts/HelveticaNeueRoman.otf"),
    "HelveticaNeue-Thin": require("@/assets/fonts/HelveticaNeueThin.otf"),
    "HelveticaNeue-ThinItalic": require("@/assets/fonts/HelveticaNeueThinItalic.otf"),
    "HelveticaNeue-UltraLight": require("@/assets/fonts/HelveticaNeueUltraLight.otf"),
    "HelveticaNeue-UltraLightItalic": require("@/assets/fonts/HelveticaNeueUltraLightItalic.otf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  const Screens = [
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
    <Stack>
      {Screens.map((screen) => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          options={screen.options}
        />
      ))}
    </Stack>
  );
}
