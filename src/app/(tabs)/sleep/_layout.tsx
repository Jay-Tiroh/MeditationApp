import CustomHeader from "@/components/navigation/CustomHeader";
import { Stack } from "expo-router";

export default function SleepLayout() {
  return (
    <Stack>
      {/* Welcome — no header */}
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />

      {/* Home — no header */}
      <Stack.Screen
        name="home"
        options={{
          headerShown: false,
        }}
      />

      {/* Options — back arrow + like & download, no logo */}
      <Stack.Screen
        name="options"
        options={{
          headerTransparent: true,
          header: () => (
            <CustomHeader goBack goBackBGColor goBackType="arrow" rightBtn />
          ),
        }}
      />

      {/* Musiclist — back arrow only, no logo */}
      <Stack.Screen
        name="musiclist"
        options={{
          headerTransparent: true,
          header: () => (
            <CustomHeader
              goBack
              goBackBGColor={true}
              goBackType="arrow"
              title="Sleep Music"
            />
          ),
        }}
      />

      {/* Music — cross back button + like & download */}
      <Stack.Screen
        name="music"
        options={{
          headerTransparent: true,
          header: () => (
            <CustomHeader
              goBack
              goBackBGColor={true}
              goBackType="cross"
              rightBtn
              rightBtnBgColor="rgba(3, 22, 76, 0.55)"
            />
          ),
        }}
      />
    </Stack>
  );
}
