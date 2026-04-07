import CustomHeader from "@/components/navigation/CustomHeader";
import { Stack } from "expo-router";

export default function AuthLayout() {
  const welcomeScreens = [
    {
      name: "welcome",
      options: {
        headerTransparent: true,
        header: () => <CustomHeader logo={true} logoType="light" />,
      },
    },
    {
      name: "chooseTopic",
      headerTransparent: true,
      options: {
        headerShown: false,
      },
    },
    {
      name: "reminders",
      headerTransparent: true,
      options: {
        headerShown: false,
      },
    },
  ];

  return (
    <Stack>
      {welcomeScreens.map((screen) => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          options={screen.options}
        />
      ))}
    </Stack>
  );
}
