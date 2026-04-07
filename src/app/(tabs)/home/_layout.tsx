import CustomHeader from "@/components/navigation/CustomHeader";
import { Colors } from "@/constants/colors";
import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          header: () => <CustomHeader logo={true} color={Colors.background} />,
        }}
      />
      <Stack.Screen
        name="course-details/index"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
