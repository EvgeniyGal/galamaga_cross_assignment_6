import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  label: string;
  onRemove?: () => void;
  add?: boolean;
  onPress?: () => void;
};

export function IngredientChip({label, onRemove, add = false, onPress}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.chip, add && styles.add]}
      activeOpacity={0.85}>
      <Text style={[styles.label, add && styles.addLabel]}>{label}</Text>
      {onRemove ? (
        <View>
          <Text style={styles.remove}>×</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.chip,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  add: {
    backgroundColor: colors.primarySoft,
  },
  label: {
    ...typography.caption,
    color: colors.text,
  },
  addLabel: {
    color: colors.primary,
  },
  remove: {
    color: colors.textMuted,
    fontSize: 16,
  },
});
