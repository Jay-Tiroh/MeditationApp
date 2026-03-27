import HeroicComponent from "@/src/components/auth/HeroicComponent";
import SignInForm from "@/src/components/auth/SignInForm";
import SafeAvoidingView from "@/src/components/SafeAvoidingView";
import Spacer from "@/src/components/Spacer";
import ThemedText from "@/src/components/ThemedText";
import { Colors } from "@/src/constants/colors";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const signIn = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HeroicComponent isSignIn={true} />

      <SafeAvoidingView isAvoiding={true} style={{ flex: 1 }}>
        <Spacer size={40} />
        <SignInForm />
        <View style={{ alignItems: "center" }}>
          <ThemedText color="secondary" weight="medium" type="tiny">
            DON'T HAVE AN ACCOUNT?{" "}
            <Link href="/(auth)/signUp">
              <ThemedText
                customStyles={{ color: Colors.textPurple }}
                weight="medium"
                type="tiny"
              >
                SIGN UP
              </ThemedText>
            </Link>
          </ThemedText>
        </View>
        <Spacer size={50} />
      </SafeAvoidingView>
    </SafeAreaView>
  );
};

export default signIn;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    backgroundColor: Colors.background,
  },
});
