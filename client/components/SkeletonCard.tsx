import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, Easing } from "react-native-reanimated";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";

export default function SkeletonCard({ width = "100%", height = 84 }: { width?: number | string; height?: number }) {
  const pulse = useSharedValue(0.6);

  pulse.value = withRepeat(
    withTiming(1, { duration: 700, easing: Easing.inOut(Easing.ease) }),
    -1,
    true
  );

  const style = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  return (
    <Animated.View style={[styles.card, { width, height }, style]} />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
});
