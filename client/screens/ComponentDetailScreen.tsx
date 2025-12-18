import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { components } from "@/data/components";
import { componentImages } from "@/data/components";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ComponentDetail">;
type RouteType = RouteProp<RootStackParamList, "ComponentDetail">;

export default function ComponentDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { theme, isDark } = useTheme();
  const { componentId } = route.params;

  const component = components.find((c) => c.id === componentId);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: component?.name || "Component",
    });
  }, [navigation, component?.name]);

  if (!component) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.notFound}>
          <ThemedText>Component not found</ThemedText>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.pinDiagram,
            { backgroundColor: theme.backgroundSecondary },
          ]}
        >
          <Image
            source={componentImages[component.id] ?? require("../../assets/images/voltbase-logo.png")}
            style={styles.pinImage}
            resizeMode="contain"
          />
          <ThemedText
            style={styles.pinDiagramText}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            Pin Diagram
          </ThemedText>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>About</ThemedText>
          <ThemedText
            style={styles.description}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            {component.description}
          </ThemedText>
        </View>

        {/* Specifications Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Key Specifications</ThemedText>
          {component.specs.map((spec, index) => (
            <View key={index} style={styles.bulletItem}>
              <ThemedText style={styles.bullet}>•</ThemedText>
              <ThemedText
                style={styles.bulletText}
                lightColor={Colors.light.textSecondary}
                darkColor={Colors.dark.textSecondary}
              >
                {spec}
              </ThemedText>
            </View>
          ))}
        </View>

        {/* Common Uses Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Common Uses</ThemedText>
          {component.uses.map((use, index) => (
            <View key={index} style={styles.bulletItem}>
              <ThemedText style={styles.bullet}>•</ThemedText>
              <ThemedText
                style={styles.bulletText}
                lightColor={Colors.light.textSecondary}
                darkColor={Colors.dark.textSecondary}
              >
                {use}
              </ThemedText>
            </View>
          ))}
        </View>

        {/* Beginner Tips Section */}
        <View
          style={[
            styles.tipsCard,
            {
              backgroundColor: isDark
                ? Colors.dark.infoBackground
                : Colors.light.infoBackground,
            },
          ]}
        >
          <View style={styles.tipsHeader}>
            <Feather
              name="info"
              size={18}
              color={isDark ? Colors.dark.primary : Colors.light.primary}
            />
            <ThemedText style={styles.tipsTitle}>Beginner Tips</ThemedText>
          </View>
          <ThemedText
            style={styles.tipsText}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            {component.tips}
          </ThemedText>
        </View>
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
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  pinDiagram: {
    aspectRatio: 16 / 9,
    borderRadius: BorderRadius.md,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  pinImage: {
    width: "46%",
    height: "62%",
    marginBottom: Spacing.sm,
  },
  pinDiagramText: {
    fontSize: 14,
    marginTop: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
  },
  bullet: {
    fontSize: 14,
    marginRight: Spacing.sm,
    width: 12,
  },
  bulletText: {
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  tipsCard: {
    borderRadius: BorderRadius.md,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  tipsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: Spacing.sm,
  },
  tipsText: {
    fontSize: 14,
    lineHeight: 22,
  },
});
