import React, { useState, useEffect, useRef } from "react";
import { View, StyleSheet, Image, Pressable, ScrollView, Dimensions } from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useRoute } from "@react-navigation/native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import type { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width } = Dimensions.get("window");

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "MainTabs">;

const pages = [
  {
    title: "Welcome to VoltBase",
    subtitle: "Learn electronics with clear, friendly guides and examples.",
    image: require("../../assets/images/voltbase-logo.png"),
  },
  {
    title: "Trial Mode",
    subtitle:
      "This demo shows core features and is intended as a lightweight trial. Some content and features may be limited.",
    image: require("../../assets/images/voltbase-logo.png"),
  },
  {
    title: "Future Improvements",
    subtitle:
      "We'll add richer tutorials, offline support, and community-contributed examples in future updates.",
    image: require("../../assets/images/voltbase-logo.png"),
  },
  {
    title: "Ready to Start",
    subtitle: "Let's explore components and build projects. Tap Get Started to continue.",
    image: require("../../assets/images/voltbase-logo.png"),
  },
];

export default function OnboardingScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [page, setPage] = useState(0);
  const route = useRoute();

  // shared-logo animation state: if navigated from Splash with `sharedLogo` param,
  // play a scale animation on the first page logo to make it feel connected.
  const sharedLogoRequested = Boolean((route as any)?.params?.sharedLogo);
  const logoScale = useSharedValue(sharedLogoRequested ? 1.4 : 1);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
  }));

  useEffect(() => {
    if (sharedLogoRequested) {
      // animate the logo down to normal size when onboarding mounts
      logoScale.value = withTiming(1, { duration: 650, easing: Easing.out(Easing.exp) });
      // clear the param so it doesn't replay if user navigates back
      try {
        // @ts-ignore
        navigation.setParams({ sharedLogo: false });
      } catch (e) {
        // ignore if navigation doesn't support setParams here
      }
    }
  }, [sharedLogoRequested, logoScale]);

  const scrollRef = useRef<ScrollView | null>(null);

  const goToPage = (next: number) => {
    const clamped = Math.max(0, Math.min(next, pages.length - 1));
    setPage(clamped);
    scrollRef.current?.scrollTo({ x: clamped * width, animated: true });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        ref={scrollRef}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        contentContainerStyle={{ alignItems: "center", justifyContent: "center" }}
      >
        {pages.map((p, i) => (
          <Animated.View
            key={i}
            entering={FadeInDown.delay(80 * i).springify()}
            style={[styles.page, { width }]}
          >
            {i === 0 ? (
              <Animated.Image
                source={p.image}
                style={[styles.image, sharedLogoRequested ? logoAnimatedStyle : null]}
                resizeMode="contain"
              />
            ) : (
              <Animated.Image source={p.image} style={styles.image} resizeMode="contain" />
            )}

            {/* Trial modal-like card on page 1 */}
            {i === 1 ? (
              <View style={[styles.trialCard, { backgroundColor: theme.cardBackground }]}>
                <ThemedText style={styles.trialTitle}>This is a trial mode</ThemedText>
                <ThemedText style={styles.trialText} lightColor={theme.textSecondary}>
                  The app is a demo here — content and features are representative. Full features will be available in upcoming releases.
                </ThemedText>
              </View>
            ) : null}
            <ThemedText style={styles.title}>{p.title}</ThemedText>
            <ThemedText style={styles.subtitle} lightColor={theme.textSecondary} darkColor={theme.textSecondary}>{p.subtitle}</ThemedText>
          </Animated.View>
        ))}
      </ScrollView>

      <Animated.View entering={FadeInUp.delay(600).springify()} style={styles.footer}>
        <View style={styles.dots}>
          {pages.map((_, i) => (
            <View key={i} style={[styles.dot, i === page ? { backgroundColor: theme.primary } : { backgroundColor: theme.border }]} />
          ))}
        </View>

        <Pressable
          onPress={() => {
            if (page < pages.length - 1) {
              goToPage(page + 1);
            } else {
              navigation.replace("MainTabs");
            }
          }}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <ThemedText style={styles.buttonText}>{page < pages.length - 1 ? "Next" : "Get Started"}</ThemedText>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  page: { paddingHorizontal: Spacing.lg },
  image: { width: 160, height: 160, marginBottom: Spacing.lg },
  title: { fontSize: 22, fontWeight: "700", textAlign: "center", marginBottom: Spacing.sm },
  subtitle: { fontSize: 15, textAlign: "center", paddingHorizontal: Spacing.md },
  footer: { padding: Spacing.lg, alignItems: "center" },
  dots: { flexDirection: "row", gap: 8, marginBottom: Spacing.md },
  dot: { width: 10, height: 10, borderRadius: 10 },
  trialCard: {
    marginVertical: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    maxWidth: 520,
    alignSelf: "center",
  },
  trialTitle: { fontSize: 16, fontWeight: "700", marginBottom: Spacing.xs },
  trialText: { fontSize: 14, textAlign: "center" },
  button: { height: 52, borderRadius: BorderRadius.md, alignItems: "center", justifyContent: "center", width: "100%" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
