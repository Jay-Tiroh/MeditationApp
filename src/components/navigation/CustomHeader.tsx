import BackSvg from "@/assets/images/back.svg";
import Cross from "@/assets/images/cross.svg";
import Download from "@/assets/images/download.svg";
import Like from "@/assets/images/like.svg";
import LogoLight from "@/assets/images/logo-light.svg";
import Logo from "@/assets/images/logo.svg";
import { Colors } from "@/constants/colors";
import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ThemedText from "../general/ThemedText";

type CustomHeaderProps = {
  logo?: boolean;
  transparent?: boolean;
  color?: string;
  logoType?: "light" | "dark";
  goBack?: boolean;
  goBackBGColor?: boolean;
  goBackType?: "arrow" | "cross";
  rightBtn?: boolean;
  rightBtnBgColor?: string;
  title?: string;
};

const CustomHeader = ({
  logo,
  goBack,
  goBackBGColor,
  goBackType = "arrow",
  logoType = "dark",
  rightBtn,
  transparent,
  color,
  rightBtnBgColor,
  title,
}: CustomHeaderProps) => {
  const navigator = useRouter();

  return (
    <SafeAreaView
      style={[
        styles.container,
        transparent && { backgroundColor: "transparent" },
        color && { backgroundColor: color },
      ]}
    >
      {/* LEFT — always rendered for balance */}
      {goBack && (
        <View style={styles.side}>
          <TouchableOpacity
            style={[
              styles.svgWrapper,
              {
                backgroundColor: goBackBGColor ? Colors.grey300 : "transparent",
              },
            ]}
            hitSlop={20}
            onPress={navigator.back}
          >
            {goBackType === "arrow" ? (
              <BackSvg style={styles.svg} />
            ) : (
              <Cross style={styles.svg} />
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* CENTER */}
      <View style={styles.center}>
        {logo &&
          (logoType === "dark" ? (
            <Logo style={styles.logo} />
          ) : (
            <LogoLight style={styles.logo} />
          ))}
        {title && (
          <ThemedText
            weight="bold"
            customStyles={{
              fontSize: 24,
              color: Colors.grey150,
              lineHeight: 1.08 * 24,
            }}
          >
            {title}
          </ThemedText>
        )}
      </View>

      {/* RIGHT — always rendered for balance */}
      {rightBtn && (
        <View style={styles.right}>
          <>
            <TouchableOpacity
              style={[
                styles.rightBtnWrapper,
                rightBtnBgColor && { backgroundColor: rightBtnBgColor },
              ]}
            >
              <Like style={styles.rightSvg} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.rightBtnWrapper,
                rightBtnBgColor && { backgroundColor: rightBtnBgColor },
              ]}
            >
              <Download style={styles.rightSvg} />
            </TouchableOpacity>
          </>
        </View>
      )}
    </SafeAreaView>
  );
};

export default CustomHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    height: 130,
    width: "100%",
    marginBottom: 0,
  },

  side: {
    width: 55,
    height: 55,
    justifyContent: "center",
  },
  right: {
    width: 55 * 2 + 12, // two buttons + gap — mirrors left side width visually
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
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
    width: 55,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 38,
    borderColor: Colors.buttonSecondary,
    borderWidth: 1,
  },

  rightBtnWrapper: {
    width: 55,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 38,
    backgroundColor: "rgba(3, 22, 76, 0.55)",
  },

  rightSvg: {
    width: 18,
    height: 18,
  },
});
