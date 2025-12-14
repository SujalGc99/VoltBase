import React from "react";
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { components, ComponentItem } from "@/data/components";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ComponentList">;
type RouteType = RouteProp<RootStackParamList, "ComponentList">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ComponentCardProps {
  item: ComponentItem;
  onPress: () => void;
}

function ComponentCard({ item, onPress }: ComponentCardProps) {
  const { theme } = useTheme();
  const backgroundColor = useSharedValue(theme.cardBackground);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: backgroundColor.value,
  }));

  const handlePressIn = () => {
    backgroundColor.value = withTiming(theme.backgroundSecondary, { duration: 100 });
  };

  const handlePressOut = () => {
    backgroundColor.value = withTiming(theme.cardBackground, { duration: 100 });
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.componentCard,
        {
          borderColor: theme.border,
        },
        animatedStyle,
      ]}
    >
      <ThemedText style={styles.componentName}>{item.name}</ThemedText>
      <ThemedText
        style={styles.componentDescription}
        numberOfLines={2}
        lightColor={Colors.light.textSecondary}
        darkColor={Colors.dark.textSecondary}
      >
        {item.description}
      </ThemedText>
    </AnimatedPressable>
  );
}

export default function ComponentListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { theme } = useTheme();
  const { categoryId, categoryName } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: categoryName,
    });
  }, [navigation, categoryName]);

  const filteredComponents = components.filter(
    (component) => component.categoryId === categoryId
  );

  const handleComponentPress = (componentId: string) => {
    navigation.navigate("ComponentDetail", { componentId });
  };

  const renderItem = ({ item }: { item: ComponentItem }) => (
    <ComponentCard
      item={item}
      onPress={() => handleComponentPress(item.id)}
    />
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        style={styles.list}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingBottom: insets.bottom + Spacing.xl,
          },
        ]}
        data={filteredComponents}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <ThemedText
              lightColor={Colors.light.textSecondary}
              darkColor={Colors.dark.textSecondary}
            >
              No components found in this category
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
  list: {
    flex: 1,
  },
  listContent: {
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  componentCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  componentName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  componentDescription: {
    fontSize: 14,
  },
  separator: {
    height: Spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: Spacing.xl,
  },
});
