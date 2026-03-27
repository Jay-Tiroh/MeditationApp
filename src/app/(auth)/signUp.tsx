import HeroicComponent from "@/src/components/auth/HeroicComponent";
import SignUpForm from "@/src/components/auth/SignUpForm";
import SafeAvoidingView from "@/src/components/SafeAvoidingView";
import Spacer from "@/src/components/Spacer";
import { Colors } from "@/src/constants/colors";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const signUp = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HeroicComponent isSignIn={false} />
      <SafeAvoidingView isAvoiding={true} safeAreaStyle={styles.container}>
        <Spacer size={50} />
        <View style={styles.content}>
          <SignUpForm />
        </View>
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
