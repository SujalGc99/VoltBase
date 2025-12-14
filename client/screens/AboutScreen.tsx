import React from "react";
import { View, StyleSheet, ScrollView, Image, Linking, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface InfoCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

function InfoCard({ icon, title, description, delay }: InfoCardProps) {
  const { theme } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).springify()}
      style={[styles.infoCard, { backgroundColor: theme.cardBackground }]}
    >
      <View
        style={[
          styles.infoIconContainer,
          { backgroundColor: Colors.light.infoBackground },
        ]}
      >
        <Feather name={icon as any} size={24} color={Colors.light.primary} />
      </View>
      <View style={styles.infoContent}>
        <ThemedText style={styles.infoTitle}>{title}</ThemedText>
        <ThemedText
          style={styles.infoDescription}
          lightColor={Colors.light.textSecondary}
          darkColor={Colors.dark.textSecondary}
        >
          {description}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

interface SocialButtonProps {
  icon: string;
  label: string;
  onPress: () => void;
  delay: number;
}

function SocialButton({ icon, label, onPress, delay }: SocialButtonProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 150 });
        }}
        style={[
          styles.socialButton,
          { backgroundColor: theme.cardBackground },
          animatedStyle,
        ]}
      >
        <Feather name={icon as any} size={22} color={Colors.light.primary} />
        <ThemedText style={styles.socialLabel}>{label}</ThemedText>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const handleWebsitePress = () => {
    Linking.openURL("https://voltbase.app");
  };

  const handleEmailPress = () => {
    Linking.openURL("mailto:support@voltbase.app");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + Spacing.xl,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInUp.springify()}
          style={styles.logoSection}
        >
          <View style={[styles.logoContainer, { backgroundColor: Colors.light.infoBackground }]}>
            <Image
              source={require("../../assets/images/voltbase-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <ThemedText style={styles.appName}>VoltBase</ThemedText>
          <ThemedText
            style={styles.tagline}
            lightColor={Colors.light.primary}
            darkColor={Colors.dark.primary}
          >
            Learn Grow
          </ThemedText>
          <ThemedText
            style={styles.version}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            Version 1.0.0
          </ThemedText>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={styles.descriptionSection}
        >
          <ThemedText style={styles.description}>
            VoltBase is your ultimate companion for learning electronics. Browse
            through our comprehensive library of electronic components, understand
            their specifications, and discover practical applications for your
            projects.
          </ThemedText>
        </Animated.View>

        <View style={styles.featuresSection}>
          <ThemedText style={styles.sectionTitle}>Features</ThemedText>
          <InfoCard
            icon="book-open"
            title="Comprehensive Library"
            description="Detailed information on hundreds of electronic components"
            delay={200}
          />
          <InfoCard
            icon="zap"
            title="Quick Reference"
            description="Instant access to specifications, pinouts, and usage tips"
            delay={250}
          />
          <InfoCard
            icon="heart"
            title="Beginner Friendly"
            description="Written in plain language for easy understanding"
            delay={300}
          />
          <InfoCard
            icon="refresh-cw"
            title="Regular Updates"
            description="New components and guides added frequently"
            delay={350}
          />
        </View>

        <View style={styles.connectSection}>
          <ThemedText style={styles.sectionTitle}>Connect With Us</ThemedText>
          <View style={styles.socialButtons}>
            <SocialButton
              icon="globe"
              label="Website"
              onPress={handleWebsitePress}
              delay={400}
            />
            <SocialButton
              icon="mail"
              label="Email"
              onPress={handleEmailPress}
              delay={450}
            />
          </View>
        </View>

        <Animated.View
          entering={FadeInDown.delay(500).springify()}
          style={styles.footer}
        >
          <ThemedText
            style={styles.footerText}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            Made with care for electronics enthusiasts
          </ThemedText>
          <ThemedText
            style={styles.copyright}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            2024 VoltBase. All rights reserved.
          </ThemedText>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  logoSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.xl,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  logo: {
    width: 70,
    height: 70,
  },
  appName: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  tagline: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  version: {
    fontSize: 14,
  },
  descriptionSection: {
    marginBottom: Spacing.xl,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  featuresSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: Spacing.lg,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  infoDescription: {
    fontSize: 14,
  },
  connectSection: {
    marginBottom: Spacing.xl,
  },
  socialButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  socialLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  footerText: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  copyright: {
    fontSize: 12,
  },
});
