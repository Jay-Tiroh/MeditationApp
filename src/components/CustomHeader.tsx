import { StyleSheet, TouchableOpacity, View } from "react-native";

import BackSvg from "@/assets/images/back.svg";
import LogoLight from "@/assets/images/logo-light.svg";
import Logo from "@/assets/images/logo.svg";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../constants/colors";

const useAppNavigation = () => {};

type CustomHeaderProps = {
  logo?: boolean;
  logoType?: "light" | "dark";
  goBack?: boolean;
  rightBtn?: React.ComponentType<any>;
  rightBtnAction?: () => void;
};

const CustomHeader = ({
  logo,
  goBack,
  logoType = "dark",
  rightBtn: RightBtn,
  rightBtnAction,
}: CustomHeaderProps) => {
  const navigator = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* LEFT */}
      <View style={styles.side}>
        {goBack && (
          <TouchableOpacity
            style={styles.svgWrapper}
            hitSlop={20}
            onPress={navigator.back}
          >
            <BackSvg style={styles.svg} />
          </TouchableOpacity>
        )}
      </View>

      {/* CENTER */}
      {logo && (
        <View style={styles.center}>
          {logoType === "dark" ? (
            <Logo style={[styles.logo]} />
          ) : (
            <LogoLight style={[styles.logo]} />
          )}
        </View>
      )}

      {/* RIGHT - placeholder to keep layout balanced */}
      <View style={styles.side} />
    </SafeAreaView>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    height: 70,
    top: 30,
    width: "100%",
    backgroundColor: "transparent", // 👈 key change
  },

  side: {
    width: 40,
    justifyContent: "center",
  },

  right: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: 12,
  },

  center: {
    flex: 1,
    alignItems: "center",
  },

  logo: {
    height: 50,
    width: 168,
  },
  svg: {
    width: 18,
    height: 18,
    tintColor: Colors.textPrimary,
  },

  svgWrapper: {
    padding: 4,
    width: 55,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 38,
    borderColor: Colors.buttonSecondary,
    borderWidth: 1,
  },
});
