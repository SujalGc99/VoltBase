import React, { useState, useCallback } from "react";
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
import { useNavigation } from "@react-navigation/native";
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
          backgroundColor: isSelected ? Colors.light.primary : theme.cardBackground,
          borderColor: isSelected ? Colors.light.primary : theme.border,
        },
        animatedStyle,
      ]}
    >
      <Feather
        name={icon as any}
        size={16}
        color={isSelected ? "#FFFFFF" : theme.text}
      />
      <ThemedText
        style={[
          styles.categoryFilterText,
          { color: isSelected ? "#FFFFFF" : theme.text },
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
          source={componentImages[item.id]}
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
                color={star <= Math.floor(item.rating) ? Colors.light.ratingColor : "#E5E7EB"}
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
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
    maxHeight: 44,
  },
  categoryFiltersContainer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryFilter: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  categoryFilterText: {
    fontSize: 13,
    fontWeight: "500",
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  componentCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  componentImage: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.sm,
  },
  componentInfo: {
    flex: 1,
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
    gap: 2,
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
