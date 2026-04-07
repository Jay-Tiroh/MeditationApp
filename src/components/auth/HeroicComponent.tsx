import Bg from "@/assets/images/auth-bg.svg";
import Google from "@/assets/images/google.svg";
import Button from "@/components/general/Button";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import { Colors } from "@/constants/colors";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import React from "react";
import { StyleSheet, View } from "react-native";
const HeroicComponent = ({ isSignIn }: { isSignIn: boolean }) => {
  return (
    <View style={styles.container}>
      <Bg width={"100%"} height={400} style={styles.bg} />
      <View style={styles.contentWrapper}>
        <View style={styles.content}>
          <ThemedText type="title" weight="bold" color="primary">
            {isSignIn ? "Welcome back" : "Create your account"}
          </ThemedText>
          <Spacer size={33} />

          {/* Social Login Options */}
          <View style={styles.optionsCtaWrapper}>
            {/* facebook */}
            <Button
              type="primary"
              customStyles={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "flex-start",
                gap: 40,
                paddingHorizontal: 30,
              }}
              //   action="/signIn"
            >
              <FontAwesome
                name="facebook-f"
                size={22}
                color="white"
                // style={{ : "flex-start" }}
              />
              <ThemedText weight="medium" type="tiny" color="btnTextLight">
                CONTINUE WITH FACEBOOK
              </ThemedText>
            </Button>

            {/* google */}
            <Button
              customStyles={{
                width: "100%",
                flexDirection: "row",
                justifyContent: "flex-start",
                gap: 40,
                paddingHorizontal: 30,
                backgroundColor: "transparent",
                borderWidth: 1,
                borderColor: Colors.buttonSecondary,
              }}
              //   action="/signIn"
            >
              <Google />
              <ThemedText weight="medium" type="tiny" color="primary">
                CONTINUE WITH GOOGLE
              </ThemedText>
            </Button>
          </View>

          <Spacer size={40} />
          <ThemedText color="secondary" weight="bold" type="tiny">
            OR LOG IN WITH EMAIL
          </ThemedText>
        </View>
      </View>
    </View>
  );
};

export default HeroicComponent;

const styles = StyleSheet.create({
  container: {
    padding: 0,
    flex: 1,
    maxHeight: 400,
  },
  bg: {
    position: "absolute",
    top: -30,
  },
  contentWrapper: {
    position: "absolute",
    top: 130,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  content: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "center",
  },
  optionsCtaWrapper: {
    alignItems: "center",
    gap: 20,
    width: "100%",
  },
});
