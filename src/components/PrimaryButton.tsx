import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {colors} from '../theme/colors';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  title: string;
  onPress?: () => void;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'honey';
  style?: ViewStyle;
};

export function PrimaryButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  style,
}: Props) {
  const palette = {
    primary: {bg: colors.primary, fg: colors.white},
    secondary: {bg: colors.surface, fg: colors.primary},
    honey: {bg: colors.honey, fg: colors.text},
  }[variant];

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.button,
        {backgroundColor: palette.bg},
        variant === 'secondary' && styles.secondary,
        style,
      ]}>
      <View style={styles.content}>
        {icon ? <Text style={[styles.icon, {color: palette.fg}]}>{icon}</Text> : null}
        <Text style={[styles.title, {color: palette.fg}]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: sizes.minTap,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: colors.shadow,
        shadowOpacity: 0.12,
        shadowRadius: 10,
        shadowOffset: {width: 0, height: 4},
      },
      android: {elevation: 3},
    }),
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.primary,
    elevation: 0,
    shadowOpacity: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  icon: {
    fontSize: 16,
  },
  title: {
    ...typography.bodyMedium,
  },
});
