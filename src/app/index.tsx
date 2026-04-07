import Bg from "@/assets/images/index-bg.svg";
import Illustration from "@/assets/images/index-ill.svg";
import SafeAvoidingView from "@/components/general/SafeAvoidingView";
import Spacer from "@/components/general/Spacer";
import ThemedText from "@/components/general/ThemedText";
import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import Button from "../components/general/Button";
import { Colors } from "../constants/colors";

export default function Index() {
  return (
    <SafeAvoidingView edges={["bottom"]} safeAreaStyle={styles.container}>
      <Bg width={"100%"} height={534} />
      <View style={styles.illustrationWrapper}>
        <Illustration />
      </View>
      <Spacer size={30} />
      <View style={styles.content}>
        <ThemedText type="title" weight="bold" color="primary">
          We are what we do
        </ThemedText>
        <ThemedText customStyles={{ maxWidth: 380, textAlign: "center" }}>
          Thousand of people are using silent moon for smalls meditation
        </ThemedText>
      </View>

      <Spacer size={70} />
      <View style={styles.ctaWrapper}>
        <Button type="faded" action="/signUp">
          <ThemedText weight="medium" color="btnTextLight">
            SIGN UP
          </ThemedText>
        </Button>
        <ThemedText color="secondary" weight="medium" type="tiny">
          ALREADY HAVE AN ACCOUNT?{" "}
          <Link href="/(auth)/signIn">
            <ThemedText
              customStyles={{ color: Colors.textPurple }}
              weight="medium"
              type="tiny"
            >
              LOG IN
            </ThemedText>
          </Link>
        </ThemedText>
      </View>
    </SafeAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 0,
    paddingBottom: 10,
    flex: 1,
    backgroundColor: Colors.background,
  },

  illustrationWrapper: {
    position: "absolute",
    top: 180,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    alignSelf: "center",
  },

  content: {
    alignItems: "center",
    gap: 15,
  },
  ctaWrapper: {
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 20,
  },
});
