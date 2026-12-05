import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export const ink = "#152a42",
  blue = "#234fc4",
  muted = "#526475";
export const s = StyleSheet.create({
  title: { fontSize: 32, fontWeight: "800", color: ink, letterSpacing: -1.2 },
  heading: { fontSize: 20, fontWeight: "700", color: ink },
  body: { fontSize: 15, color: muted, lineHeight: 22 },
  label: { fontSize: 13, fontWeight: "700", color: ink },
  row: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#d4dedf",
  },
  error: { color: "#9b3529", fontSize: 14 },
});
export function Page({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f6f6ef" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            alignItems: "center",
            padding: 18,
            paddingBottom: 48,
          }}
        >
          <View style={{ width: "100%", maxWidth: 620, gap: 16 }}>
            {children}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
export function Action({
  label,
  onPress,
  active = false,
  danger = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  active?: boolean;
  danger?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        alignSelf: "flex-start",
        minHeight: 44,
        justifyContent: "center",
        paddingHorizontal: 14,
        borderRadius: 10,
        backgroundColor: active ? blue : danger ? "#ffede9" : "#e7eded",
        opacity: pressed || disabled ? 0.65 : 1,
      })}
    >
      <Text
        style={{
          fontWeight: "700",
          color: active ? "white" : danger ? "#932b27" : ink,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
