import HeroicComponent from "@/components/auth/HeroicComponent";
import SignInForm from "@/components/auth/SignInForm";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const signIn = () => {
  return (
    <SafeAreaView style={styles.container}>
      <HeroicComponent isSignIn={true} />
      <SafeAvoidingView
        isAvoiding={true}
        edges={[]}
        offset={400}
        style={{ flex: 1 }}
      >
        <Spacer size={40} />
        <SignInForm />
      </SafeAvoidingView>

      {/* Pinned footer — outside the avoiding view */}
      <View style={styles.footer}>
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
  footer: {
    alignItems: "center",
    paddingBottom: 16,
  },
});
