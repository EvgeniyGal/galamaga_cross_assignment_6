import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, sizes, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  portions: number;
  calories: number;
  hint: string;
  onChange: (value: number) => void;
};

export function PortionStepper({portions, calories, hint, onChange}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Калькулятор порцій і калорій</Text>
      <View style={styles.row}>
        <View style={styles.stepper}>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => onChange(Math.max(1, portions - 1))}>
            <Text style={styles.stepLabel}>−</Text>
          </TouchableOpacity>
          <Text style={styles.portions}>{portions} порції</Text>
          <TouchableOpacity
            style={styles.stepBtn}
            onPress={() => onChange(portions + 1)}>
            <Text style={styles.stepLabel}>+</Text>
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.totalLabel}>Разом</Text>
          <Text style={styles.calories}>{calories} ккал</Text>
        </View>
      </View>
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  stepBtn: {
    width: sizes.minTap,
    height: sizes.minTap,
    borderRadius: radii.md,
    backgroundColor: colors.chip,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLabel: {
    fontSize: 20,
    color: colors.text,
  },
  portions: {
    ...typography.bodyMedium,
    color: colors.text,
  },
  totalLabel: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'right',
  },
  calories: {
    ...typography.h2,
    color: colors.primary,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
