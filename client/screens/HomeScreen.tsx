import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
  FadeInRight,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { categories } from "@/data/categories";
import { components, ComponentItem, componentImages } from "@/data/components";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CategoryCircleProps {
  id: string;
  name: string;
  icon: string;
  index: number;
  onPress: () => void;
}

function CategoryCircle({ name, icon, index, onPress }: CategoryCircleProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInRight.delay(index * 50).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.9, { damping: 15, stiffness: 150 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 150 });
        }}
        style={[styles.categoryCircle, animatedStyle]}
      >
        <View style={styles.categoryIconCircle}>
          <Feather name={icon as any} size={24} color={Colors.light.primary} />
        </View>
        <ThemedText style={styles.categoryCircleLabel} numberOfLines={2}>
          {name}
        </ThemedText>
      </AnimatedPressable>
    </Animated.View>
  );
}

interface TopComponentCardProps {
  item: ComponentItem;
  index: number;
  onPress: () => void;
}

function TopComponentCard({ item, index, onPress }: TopComponentCardProps) {
  const { theme, isDark, toggleTheme } = useTheme();
  const scale = useSharedValue(1);
  const category = categories.find((c) => c.id === item.categoryId);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInDown.delay(100 + index * 60).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 150 });
        }}
        style={[
          styles.topComponentCard,
          { backgroundColor: theme.cardBackground },
          animatedStyle,
        ]}
      >
        <Image
          source={componentImages[item.id] ?? require("../../assets/images/voltbase-logo.png")}
          style={styles.componentImage}
          resizeMode="cover"
        />
        <View style={styles.componentContent}>
          <ThemedText style={styles.componentName} numberOfLines={1}>
            {item.name}
          </ThemedText>
          <ThemedText
            style={styles.componentDesc}
            numberOfLines={2}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            {item.description}
          </ThemedText>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Feather
                key={star}
                name="star"
                size={14}
                color={star <= Math.floor(item.rating) ? theme.ratingColor : "#E5E7EB"}
              />
            ))}
            <ThemedText
              style={styles.ratingText}
              lightColor={Colors.light.textSecondary}
            >
              {item.rating.toFixed(1)}
            </ThemedText>
          </View>
        </View>
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const topComponents = components.slice(0, 6);

  const filteredComponents = searchQuery
    ? components.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : topComponents;

  const handleCategoryPress = useCallback(
    (categoryId: string, categoryName: string) => {
      navigation.navigate("MainTabs" as any, {
        screen: "CategoriesTab",
        params: { initialCategory: categoryId },
      });
    },
    [navigation]
  );

  const handleComponentPress = useCallback(
    (componentId: string) => {
      navigation.navigate("ComponentDetail", { componentId });
    },
    [navigation]
  );

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + Spacing.md,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/voltbase-logo.png")}
              style={styles.headerIcon}
              resizeMode="contain"
            />
            <View>
              <ThemedText style={styles.headerTitle}>VoltBase</ThemedText>
              <ThemedText
                style={styles.headerTagline}
                lightColor={Colors.light.primary}
                darkColor={Colors.dark.primary}
              >
                Learn Grow
              </ThemedText>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Pressable
              onPress={() => toggleTheme()}
              style={({ pressed }) => [
                styles.themeToggle,
                {
                  backgroundColor: pressed
                    ? theme.backgroundTertiary
                    : theme.backgroundSecondary,
                },
              ]}
            >
              <Feather name={isDark ? "moon" : "sun"} size={20} color={theme.text} />
            </Pressable>
          </View>
        </View>

        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.searchBackground },
          ]}
        >
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search components..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 ? (
            <Pressable onPress={() => setSearchQuery("")}>
              <Feather name="x" size={20} color={theme.textSecondary} />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Categories</ThemedText>
          <Pressable
            onPress={() =>
              navigation.navigate("MainTabs" as any, { screen: "CategoriesTab" })
            }
          >
            <ThemedText
              style={styles.seeAll}
              lightColor={Colors.light.primary}
              darkColor={Colors.dark.primary}
            >
              See all
            </ThemedText>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {categories.map((category, index) => (
            <CategoryCircle
              key={category.id}
              id={category.id}
              name={category.name}
              icon={category.icon}
              index={index}
              onPress={() => handleCategoryPress(category.id, category.name)}
            />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>
            {searchQuery ? "Search Results" : "Top Components"}
          </ThemedText>
        </View>

        <View style={styles.componentsList}>
          {isLoading ? (
            // small skeleton list
            [0, 1, 2].map((i) => (
              <Animated.View key={i} entering={FadeInDown.delay(80 + i * 80).springify()}>
                <View style={[styles.topComponentCard, { height: 92, backgroundColor: theme.backgroundSecondary }]} />
              </Animated.View>
            ))
          ) : filteredComponents.length > 0 ? (
            filteredComponents.map((component, index) => (
              <TopComponentCard
                key={component.id}
                item={component}
                index={index}
                onPress={() => handleComponentPress(component.id)}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Feather name="search" size={48} color={theme.textSecondary} />
              <ThemedText
                style={styles.emptyText}
                lightColor={Colors.light.textSecondary}
              >
                No components found
              </ThemedText>
            </View>
          )}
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
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerRight: {
    justifyContent: "center",
    alignItems: "center",
  },
  themeToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  headerIcon: {
    width: 48,
    height: 48,
    marginRight: Spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
  },
  headerTagline: {
    fontSize: 13,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
  },
  categoriesRow: {
    paddingVertical: Spacing.sm,
    gap: Spacing.lg,
    marginBottom: Spacing.lg,
    alignItems: "center",
  },
  categoryCircle: {
    
    width: 72,
  },
  categoryIconCircle: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.infoBackground,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  categoryCircleLabel: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 14,
  },
  componentsList: {
    gap: Spacing.md,
  },
  topComponentCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  componentImage: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.sm,
  },
  componentContent: {
    flex: 1,
  },
  componentName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  componentDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  ratingText: {
    fontSize: 13,
    marginLeft: 6,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["4xl"],
    gap: Spacing.md,
  },
  emptyText: {
    fontSize: 16,
  },
});
