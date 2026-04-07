import CustomHeader from "@/components/navigation/CustomHeader";
import { Stack } from "expo-router";

export default function AuthLayout() {
  const authScreens = [
    {
      name: "signIn",
      options: {
        headerTransparent: true,
        header: () => <CustomHeader goBack={true} />,
      },
    },
    {
      name: "signUp",
      options: {
        headerTransparent: true,
        header: () => <CustomHeader goBack={true} />,
      },
    },
  ];

  return (
    <Stack>
      {authScreens.map((screen) => (
        <Stack.Screen
          key={screen.name}
          name={screen.name}
          options={screen.options}
        />
      ))}
    </Stack>
  );
}
