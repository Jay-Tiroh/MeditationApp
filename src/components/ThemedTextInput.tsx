import { Fonts } from "@/src/constants/fonts";
import React, { forwardRef } from "react";
import {
  Control,
  Controller,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";
import { StyleSheet, TextInput, TextInputProps, TextStyle } from "react-native";
import { Colors } from "../constants/colors";

interface ThemedTextInputProps<T extends FieldValues> extends TextInputProps {
  type?: "regular" | "title" | "tiny";
  weight?: "text" | "bold" | "medium" | "semiBold";
  color?: "primary" | "secondary";
  customStyles?: TextStyle;
  control?: Control<T>;
  name?: Path<T>;
  rules?: RegisterOptions<T>;
}

// Wrapper needed because forwardRef doesn't support generics directly
function ThemedTextInputInner<T extends FieldValues>(
  {
    type = "regular",
    weight = "text",
    color = "primary",
    customStyles,
    control,
    name,
    rules,
    ...otherProps
  }: ThemedTextInputProps<T>,
  ref: React.ForwardedRef<TextInput>,
) {
  const style = styles[type];
  const weightStyle = styles[weight];
  const colorStyle = styles[color];

  const input = (extraProps?: Partial<TextInputProps>) => {
    const {
      onChange,
      value,
      onBlur,
      ref: fieldRef,
      ...restField
    } = (extraProps ?? {}) as any;

    return (
      <TextInput
        placeholderTextColor={Colors.textSecondary}
        ref={fieldRef ?? ref}
        style={[style, weightStyle, colorStyle, customStyles]}
        {...otherProps}
        {...restField}
        value={value}
        onBlur={onBlur}
        onChangeText={onChange}
      />
    );
  };

  if (control && name) {
    return (
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field }) => input(field)}
      />
    );
  }

  return input();
}

const ThemedTextInput = forwardRef(ThemedTextInputInner) as <
  T extends FieldValues,
>(
  props: ThemedTextInputProps<T> & { ref?: React.ForwardedRef<TextInput> },
) => React.ReactElement;

export default ThemedTextInput;

const styles = StyleSheet.create({
  text: {
    fontFamily: Fonts.roman,
  },
  medium: {
    fontFamily: Fonts.medium,
  },
  semiBold: {
    fontFamily: Fonts.heavy,
  },
  bold: {
    fontFamily: Fonts.bold,
  },

  regular: {
    fontSize: 16,
    lineHeight: 1.6 * 18,
  },
  title: {
    fontSize: 20,
  },
  tiny: {
    fontSize: 12,
  },

  primary: {
    color: Colors.textPrimary,
  },
  secondary: {
    color: Colors.textSecondary,
  },
});
