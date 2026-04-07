import Check from "@/assets/images/check.svg";
import EyeClosed from "@/assets/images/eye-closed.svg";
import Button from "@/components/general/Button";
import ThemedText from "@/components/general/ThemedText";
import ThemedTextInput from "@/components/general/ThemedTextInput";
import { Colors } from "@/constants/colors";
import { Utility } from "@/constants/utility";
import { useUser } from "@/context/UserContext";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, router } from "expo-router";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { z } from "zod";

// 1. Define your schema
const signInSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character",
    ),
});

//Infer the type from the schema
type FormValues = z.infer<typeof signInSchema>;

const SignInForm = () => {
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const { setUser } = useUser();
  // Pass zodResolver into useForm
  const {
    control,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm<FormValues>({
    resolver: zodResolver(signInSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = () => setPasswordVisible((v) => !v);

  // Called only if validation passes
  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    await setUser({ username: "user", email: data.email });
    router.replace("/(welcome)/welcome");
  };

  return (
    <View style={styles.container}>
      <View style={styles.formWrapper}>
        {/* Email field */}
        <View style={Utility.inputStyleWrapper}>
          <ThemedTextInput
            control={control}
            name="email"
            placeholder="Email address"
            keyboardType="email-address"
            autoCapitalize="none"
            customStyles={{ width: "90%" }}
          />
          {dirtyFields.email && !errors.email && <Check />}
        </View>
        {errors.email && (
          <ThemedText customStyles={styles.errorText}>
            {errors.email.message}
          </ThemedText>
        )}

        {/* Password field */}
        <View style={Utility.inputStyleWrapper}>
          <ThemedTextInput
            control={control}
            name="password"
            placeholder="Password"
            // secureTextEntry={!passwordVisible}
            customStyles={{ width: "90%" }}
          />
          {passwordVisible ? (
            <EyeClosed onPress={togglePasswordVisibility} hitSlop={10} />
          ) : (
            <FontAwesome5
              name="eye"
              size={21}
              color={Colors.textPrimary}
              onPress={togglePasswordVisibility}
              hitSlop={10}
            />
          )}
        </View>
        {errors.password && (
          <ThemedText customStyles={styles.errorText}>
            {errors.password.message}
          </ThemedText>
        )}
      </View>

      <View style={styles.ctaContainer}>
        {/* 5. Wrap your action in handleSubmit */}
        <Button type="faded" action={handleSubmit(onSubmit)}>
          <ThemedText weight="medium" type="tiny" color="btnTextLight">
            LOG IN
          </ThemedText>
        </Button>
        <Link href="/(auth)/signIn">
          <ThemedText color="primary" type="tiny" weight="medium">
            Forgot Password?
          </ThemedText>
        </Link>
      </View>
    </View>
  );
};

export default SignInForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "center",
    flex: 1,
    gap: 30,
  },
  formWrapper: {
    width: "100%",
    gap: 20,
  },
  ctaContainer: {
    width: "100%",
    alignItems: "center",
    gap: 20,
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: -12,
    paddingLeft: 10,
  },
});
