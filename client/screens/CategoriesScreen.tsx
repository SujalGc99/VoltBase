import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  FlatList,
  Image,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInDown,
  FadeInUp,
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

interface CategoryFilterProps {
  id: string;
  name: string;
  icon: string;
  isSelected: boolean;
  onPress: () => void;
}

function CategoryFilter({ name, icon, isSelected, onPress }: CategoryFilterProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 15, stiffness: 150 });
      }}
      style={[
        styles.categoryFilter,
        {
          backgroundColor: isSelected ? theme.link : theme.backgroundSecondary,
          borderColor: isSelected ? theme.link : theme.border,
          minWidth: 64,
          paddingVertical: Spacing.sm - 2,
        },
        animatedStyle,
      ]}
    >
      <Feather
        name={icon as any}
        size={16}
        color={isSelected ? theme.buttonText : theme.text}
      />
      <ThemedText
        style={[
          styles.categoryFilterText,
          { color: isSelected ? theme.buttonText : theme.text },
        ]}
        numberOfLines={1}
      >
        {name}
      </ThemedText>
    </AnimatedPressable>
  );
}

interface ComponentCardProps {
  item: ComponentItem;
  index: number;
  onPress: () => void;
}

function ComponentCard({ item, index, onPress }: ComponentCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const category = categories.find((c) => c.id === item.categoryId);

  return (
    <Animated.View entering={FadeInDown.delay(index * 50).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 15, stiffness: 150 });
        }}
        style={[
          styles.componentCard,
          { backgroundColor: theme.cardBackground },
          animatedStyle,
        ]}
      >
        <Image
          source={componentImages[item.id] ?? require("../../assets/images/voltbase-logo.png")}
          style={styles.componentImage}
          resizeMode="cover"
        />
        <View style={styles.componentInfo}>
          <ThemedText style={styles.componentName} numberOfLines={1}>
            {item.name}
          </ThemedText>
          <ThemedText
            style={styles.componentCategory}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
            numberOfLines={1}
          >
            {category?.name}
          </ThemedText>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Feather
                key={star}
                name="star"
                size={12}
                color={star <= Math.floor(item.rating) ? theme.ratingColor : "#E5E7EB"}
              />
            ))}
            <ThemedText style={styles.ratingText} lightColor={Colors.light.textSecondary}>
              {item.rating.toFixed(1)}
            </ThemedText>
          </View>
        </View>
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // small artificial loading state for better perceived performance
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Initialize selected category from route params if provided
  React.useEffect(() => {
    // route.params may be nested when navigating via Tab navigator
    // supports params: { initialCategory }
    const params: any = (route as any).params || {};
    if (params?.initialCategory) {
      setSelectedCategory(params.initialCategory);
    }
  }, [route]);

  const filteredComponents = components.filter((component) => {
    const matchesSearch =
      searchQuery === "" ||
      component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      component.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === null || component.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleComponentPress = useCallback((componentId: string) => {
    navigation.navigate("ComponentDetail", { componentId });
  }, [navigation]);

  const renderItem = useCallback(
    ({ item, index }: { item: ComponentItem; index: number }) => (
      <ComponentCard
        item={item}
        index={index}
        onPress={() => handleComponentPress(item.id)}
      />
    ),
    [handleComponentPress]
  );

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Animated.View entering={FadeInUp.springify()}>
          <ThemedText style={styles.headerTitle}>Categories</ThemedText>
          <ThemedText
            style={styles.headerSubtitle}
            lightColor={Colors.light.textSecondary}
            darkColor={Colors.dark.textSecondary}
          >
            Browse all electronic components
          </ThemedText>
        </Animated.View>
        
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
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryFiltersContainer}
        style={styles.categoryFiltersScroll}
      >
        <CategoryFilter
          id="all"
          name="All"
          icon="grid"
          isSelected={selectedCategory === null}
          onPress={() => setSelectedCategory(null)}
        />
        {categories.map((category) => (
          <CategoryFilter
            key={category.id}
            id={category.id}
            name={category.name}
            icon={category.icon}
            isSelected={selectedCategory === category.id}
            onPress={() => setSelectedCategory(category.id)}
          />
        ))}
      </ScrollView>

      {isLoading ? (
        <Animated.View style={{ paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg }}>
          {[1, 2, 3, 4].map((i) => (
            <Animated.View key={i} entering={FadeInDown.delay(i * 60).springify()}>
              <View style={{ marginBottom: Spacing.sm }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={{ width: 70, height: 70, borderRadius: BorderRadius.sm, backgroundColor: theme.backgroundSecondary }} />
                  <View style={{ marginLeft: Spacing.md, flex: 1 }}>
                    <View style={{ height: 14, width: "60%", backgroundColor: theme.backgroundSecondary, borderRadius: 6, marginBottom: 8 }} />
                    <View style={{ height: 12, width: "40%", backgroundColor: theme.backgroundSecondary, borderRadius: 6 }} />
                  </View>
                </View>
              </View>
            </Animated.View>
          ))}
        </Animated.View>
      ) : (
        <FlatList
          data={filteredComponents}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="search" size={48} color={theme.textSecondary} />
              <ThemedText
                style={styles.emptyText}
                lightColor={Colors.light.textSecondary}
              >
                No components found
              </ThemedText>
            </View>
          }
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: 15,
    marginBottom: Spacing.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 44,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  categoryFiltersScroll: {
    maxHeight: 110,
    // ensure chips are vertically centered inside the scroll area
  },
  categoryFiltersContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    // allow small screens some breathing room
    paddingBottom: Spacing.sm,
    // use explicit margins for children to ensure RN compatibility
  },
  categoryFilter: {
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  categoryFilterText: {
    fontSize: 13,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    // items use marginBottom for spacing
  },
  componentCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    minHeight: 84,
  },
  componentImage: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.sm,
  },
  componentInfo: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: "center",
  },
  componentName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  componentCategory: {
    fontSize: 13,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    // use small spacing via margin on children if needed
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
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
