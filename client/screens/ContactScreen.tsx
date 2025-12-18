import React from "react";
import { View, StyleSheet, Pressable, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

export default function ContactScreen() {
  const { theme } = useTheme();

  const contacts = [
    {
      id: "email",
      label: "Email",
      value: "mail-gcgodteachcode99@gmail.com",
      icon: "mail",
      onPress: () => Linking.openURL("mailto:mail-gcgodteachcode99@gmail.com"),
    },
    {
      id: "dm",
      label: "DM",
      value: "@thecreatorsujal",
      icon: "send",
      onPress: () => {},
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "sujalgc",
      icon: "globe",
      onPress: () => Linking.openURL("https://www.linkedin.com/in/sujalgc/"),
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <View style={styles.cardContainer}>
        <ThemedText style={styles.title}>Contact Us</ThemedText>
        <ThemedText style={styles.subtitle} lightColor={theme.textSecondary}>
          We'd love to hear from you — questions, feedback, or contributions.
        </ThemedText>

        {contacts.map((c) => (
          <Pressable
            key={c.id}
            onPress={c.onPress}
            style={({ pressed }) => [
              styles.contactRow,
              { backgroundColor: theme.cardBackground, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <View style={styles.iconWrapper as any}>
              <Feather name={c.icon as any} size={20} color={theme.primary} />
            </View>
            <View style={styles.contactText as any}>
              <ThemedText style={styles.contactLabel}>{c.label}</ThemedText>
              <ThemedText style={styles.contactValue} lightColor={theme.textSecondary}>
                {c.value}
              </ThemedText>
            </View>
          </Pressable>
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.lg },
  cardContainer: { maxWidth: 760, width: "100%", alignSelf: "center", gap: Spacing.md },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { fontSize: 14 },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 44,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  contactText: { flex: 1 },
  contactLabel: { fontSize: 15, fontWeight: "600" },
  contactValue: { fontSize: 13 },
});
