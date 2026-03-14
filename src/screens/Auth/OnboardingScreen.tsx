import React, { useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { colors, spacing, borderRadius, typography } from '../../theme/theme';

type OnboardingScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;

const { width } = Dimensions.get('window');

const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingScreenNavigationProp>();

  const titleOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const buttonTranslationY = useSharedValue(100);

  useEffect(() => {
    titleOpacity.value = withTiming(1, { duration: 1000 });
    subtitleOpacity.value = withDelay(500, withTiming(1, { duration: 800 }));
    buttonTranslationY.value = withDelay(1000, withSpring(0, { damping: 12, stiffness: 90 }));
  }, []);

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: withTiming(titleOpacity.value === 1 ? 0 : 20) }]
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
    transform: [{ translateY: withTiming(subtitleOpacity.value === 1 ? 0 : 20) }]
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: buttonTranslationY.value }],
    opacity: withTiming(buttonTranslationY.value === 0 ? 1 : 0)
  }));

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={[styles.circle, titleStyle]} />

        <Animated.Text style={[styles.title, titleStyle]}>
          Your Smart AI Assistant
        </Animated.Text>

        <Animated.Text style={[styles.subtitle, subtitleStyle]}>
          Fluent in English and Nepali. Ready to boost your productivity.
        </Animated.Text>
      </View>

      <Animated.View style={[styles.footer, buttonStyle]}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Signup')}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.secondaryButtonText}>Already have an account? Log in</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'space-between',
    padding: spacing.l,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: width * 0.2,
    backgroundColor: colors.primary,
    marginBottom: spacing.xxl,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    ...typography.h1,
    textAlign: 'center',
    marginBottom: spacing.m,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.l,
  },
  footer: {
    paddingBottom: spacing.xl,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.m,
    borderRadius: borderRadius.round,
    alignItems: 'center',
    marginBottom: spacing.m,
  },
  primaryButtonText: {
    ...typography.h3,
    color: colors.background,
  },
  secondaryButton: {
    paddingVertical: spacing.s,
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...typography.bodySecondary,
    color: colors.textSecondary,
  },
});

export default OnboardingScreen;
