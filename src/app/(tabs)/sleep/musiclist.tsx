import { DarkGradientOverlay } from "@/components/general/DarkGradient";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import MusicList from "@/components/tabs/MusicList";
import { Colors } from "@/constants/colors";
import { ScrollView, StyleSheet } from "react-native";

export default function SleepMusicList() {
  return (
    <SafeAvoidingView safeAreaStyle={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, width: "100%" }} // ← add this
        contentContainerStyle={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 20,
          paddingBottom: 30,
        }}
      >
        <MusicList navType="replace" />
      </ScrollView>
      <DarkGradientOverlay />
    </SafeAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 120,
    paddingHorizontal: 20,
    flex: 1,
    backgroundColor: Colors.backgroundBlue,
  },
});
