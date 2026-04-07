import HeroicComponent from "@/components/auth/HeroicComponent";
import SignUpForm from "@/components/auth/SignUpForm";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import { Colors } from "@/constants/colors";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const signUp = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HeroicComponent isSignIn={false} />
      <SafeAvoidingView
        isAvoiding={true}
        edges={[]}
        offset={400}
        style={{ flex: 1 }}
      >
        <Spacer size={50} />
        <SignUpForm />
      </SafeAvoidingView>
    </SafeAreaView>
  );
};

export default signUp;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "center",
    flex: 1,
    gap: 30,
  },
});
