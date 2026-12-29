import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function FilterChip({label, active = false, onPress}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.chip, active && styles.active]}>
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.chip,
  },
  active: {
    backgroundColor: colors.primary,
  },
  label: {
    ...typography.caption,
    color: colors.text,
  },
  activeLabel: {
    color: colors.white,
  },
});
