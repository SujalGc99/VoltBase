import React, { useEffect } from "react";
import { View, StyleSheet, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, CommonActions } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
  runOnJS,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Splash">;

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { isDark, theme } = useTheme();

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    // initial entrance
    opacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.ease) });
    translateY.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.ease) });
    scale.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.ease) });

    // after a short delay, play a gentle zoom and fade, then navigate
    const start = setTimeout(() => {
      // zoom slightly and fade out, then navigate with a param so Onboarding can animate the logo
      scale.value = withTiming(1.4, { duration: 500, easing: Easing.in(Easing.quad) });
      opacity.value = withTiming(0, { duration: 450, easing: Easing.in(Easing.quad) });

      // navigate on JS thread after the fade completes
      const navTimer = setTimeout(() => {
        navigation.dispatch(
          CommonActions.reset({ index: 0, routes: [{ name: "Onboarding", params: { sharedLogo: true } }] })
        );
      }, 480);

      // clear navigation timer if component unmounts
      return () => clearTimeout(navTimer);
    }, 1600);

    return () => clearTimeout(start);
  }, [navigation, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
          backgroundColor: theme.backgroundRoot,
        },
      ]}
    >
      <Animated.View style={[styles.content, animatedStyle]}>
        <Image
          source={require("../../assets/images/voltbase-logo.png")}
          style={styles.icon}
          resizeMode="contain"
        />
        <ThemedText style={styles.appName}>VoltBase</ThemedText>
        <ThemedText style={styles.tagline} lightColor={theme.primary} darkColor={theme.primary}>
          Learn Grow
        </ThemedText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    alignItems: "center",
  },
  icon: {
    width: 120,
    height: 120,
    marginBottom: Spacing.xl,
  },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  tagline: {
    fontSize: 16,
    fontWeight: "400",
  },
});
