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
import Checkbox from "expo-checkbox";
import { router } from "expo-router";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";

const signUpSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores",
    ),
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

type FormValues = z.infer<typeof signUpSchema>;

const SignUpForm = () => {
  const [checked, setChecked] = React.useState(false);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const { setUser } = useUser();

  const {
    control,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm<FormValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = () => setPasswordVisible((v) => !v);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    await setUser({ username: data.username, email: data.email });
    router.replace("/(welcome)/welcome");
  };

  return (
    <View style={styles.container}>
      <View style={styles.formWrapper}>
        {/* Username */}
        <View style={Utility.inputStyleWrapper}>
          <ThemedTextInput
            control={control}
            name="username"
            placeholder="Username"
            keyboardType="default"
            autoCapitalize="none"
            customStyles={{ width: "90%" }}
          />
          {dirtyFields.username && !errors.username && <Check />}
        </View>
        {errors.username && (
          <Text style={styles.errorText}>{errors.username.message}</Text>
        )}

        {/* Email */}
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
          <Text style={styles.errorText}>{errors.email.message}</Text>
        )}

        {/* Password */}
        <View style={Utility.inputStyleWrapper}>
          <ThemedTextInput
            control={control}
            name="password"
            placeholder="Password"
            // secureTextEntry={!passwordVisible}
            customStyles={{ width: "90%" }}
          />
          {passwordVisible ? (
            <EyeClosed hitSlop={10} onPress={togglePasswordVisibility} />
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
          <Text style={styles.errorText}>{errors.password.message}</Text>
        )}
      </View>

      <View style={styles.policyWrapper}>
        <ThemedText weight="medium" type="tiny">
          I have read the{" "}
          <ThemedText
            customStyles={{ color: Colors.textPurple }}
            weight="medium"
            type="tiny"
          >
            {" "}
            Privacy Policy
          </ThemedText>
        </ThemedText>
        <Checkbox
          value={checked}
          onValueChange={setChecked}
          color={checked ? Colors.buttonPrimary : undefined}
          style={{
            borderColor: Colors.textSecondary,
            borderWidth: 1.5,
            borderRadius: 4,
            width: 24,
            height: 24,
          }}
        />
      </View>

      <View style={styles.ctaContainer}>
        <Button
          type="faded"
          disabled={!checked}
          action={handleSubmit(onSubmit)}
        >
          <ThemedText weight="medium" type="tiny" color="btnTextLight">
            GET STARTED
          </ThemedText>
        </Button>
      </View>
    </View>
  );
};

export default SignUpForm;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    alignItems: "center",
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
  policyWrapper: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "space-between",
  },
  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: -12,
    paddingLeft: 10,
  },
});
