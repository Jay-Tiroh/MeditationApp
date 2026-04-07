import ThemedText from "@/components/general/ThemedText";
import ThemedTextInput from "@/components/general/ThemedTextInput";
import { Colors } from "@/constants/colors";
import { useUser } from "@/context/UserContext";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { Alert, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ProfileFormValues = {
  username: string;
  fullName: string;
  email: string;
  about: string;
};

export default function ProfileScreen() {
  const { user, updateUser, clearUser } = useUser();

  const { control, handleSubmit } = useForm<ProfileFormValues>({
    defaultValues: {
      username: user?.username ?? "@jethro.cu",
      fullName: user?.fullname ?? "",
      email: user?.email ?? "jethro@example.com",
      about: user?.about ?? "Finding stillness one breath at a time.",
    },
  });

  const onSave = async (data: ProfileFormValues) => {
    await updateUser({
      username: data.username,
      email: data.email,
      about: data.about,
      fullname: data.fullName,
    });
    // TODO: persist profile data

    Alert.alert("Saved", "Your profile has been updated.");
  };

  const onLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: () => {
          // TODO: clear auth and navigate to login
          clearUser();
          router.replace("/");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <ThemedText
          type="title"
          weight="bold"
          color="primary"
          customStyles={styles.heading}
        >
          Profile
        </ThemedText>

        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <View style={styles.avatar}>
            <ThemedText
              type="title"
              weight="bold"
              color="btnTextLight"
              customStyles={styles.avatarInitials}
            >
              JC
            </ThemedText>
          </View>
          <Pressable>
            <ThemedText
              type="tiny"
              weight="medium"
              customStyles={styles.changePhoto}
            >
              Change photo
            </ThemedText>
          </Pressable>
        </View>

        {/* Fields */}
        <View style={styles.fields}>
          <Field label="Username">
            <ThemedTextInput<ProfileFormValues>
              control={control}
              name="username"
              customStyles={styles.input}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </Field>

          <Field label="Full name">
            <ThemedTextInput<ProfileFormValues>
              control={control}
              name="fullName"
              customStyles={styles.input}
              autoCorrect={false}
            />
          </Field>

          <Field label="Email">
            <ThemedTextInput<ProfileFormValues>
              control={control}
              name="email"
              customStyles={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </Field>

          <Field label="About">
            <ThemedTextInput<ProfileFormValues>
              control={control}
              name="about"
              customStyles={styles.totalAboutInput}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </Field>
        </View>

        {/* Save */}
        <Pressable
          style={({ pressed }) => [
            styles.saveBtn,
            pressed && styles.saveBtnPressed,
          ]}
          onPress={handleSubmit(onSave)}
        >
          <ThemedText type="regular" weight="medium" color="btnTextLight">
            Save changes
          </ThemedText>
        </Pressable>

        {/* Logout */}
        <Pressable
          style={({ pressed }) => [
            styles.logoutBtn,
            pressed && styles.logoutBtnPressed,
          ]}
          onPress={onLogout}
        >
          <ThemedText
            type="regular"
            weight="medium"
            customStyles={styles.logoutText}
          >
            Log out
          </ThemedText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <ThemedText type="tiny" weight="medium" customStyles={styles.label}>
        {label}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heading: {
    marginTop: 16,
    marginBottom: 28,
    // textAlign: "center",
  },

  // Avatar
  avatarWrapper: {
    alignItems: "center",
    marginBottom: 36,
    gap: 10,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.buttonPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontSize: 28,
    lineHeight: 34,
  },
  changePhoto: {
    color: Colors.textPurple,
    letterSpacing: 0,
  },

  // Fields
  fields: {
    gap: 20,
    marginBottom: 32,
  },
  field: {
    gap: 6,
  },
  label: {
    color: Colors.faintPurple,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  aboutInput: {
    minHeight: 100,
    paddingTop: 14,
  },

  totalAboutInput: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.textPrimary,
    minHeight: 100,
    paddingTop: 14,
  },

  // Buttons
  saveBtn: {
    backgroundColor: Colors.buttonPrimary,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 14,
  },
  saveBtnPressed: {
    opacity: 0.85,
  },
  logoutBtn: {
    backgroundColor: Colors.buttonSecondary,
    borderRadius: 50,
    paddingVertical: 16,
    alignItems: "center",
  },
  logoutBtnPressed: {
    opacity: 0.75,
  },
  logoutText: {
    color: Colors.textPrimary,
  },
});
