import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Mode = 'delivery' | 'pickup';

type Props = {
  value: Mode;
  onChange: (mode: Mode) => void;
};

export function DeliveryToggle({value, onChange}: Props) {
  return (
    <View style={styles.wrap}>
      <TouchableOpacity
        style={[styles.item, value === 'delivery' && styles.active]}
        onPress={() => onChange('delivery')}>
        <Text style={[styles.label, value === 'delivery' && styles.activeLabel]}>
          Доставка
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.item, value === 'pickup' && styles.active]}
        onPress={() => onChange('pickup')}>
        <Text style={[styles.label, value === 'pickup' && styles.activeLabel]}>
          Куплю сам
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.chip,
    borderRadius: radii.lg,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  item: {
    flex: 1,
    minHeight: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: colors.surface,
  },
  label: {
    ...typography.body,
    color: colors.textMuted,
  },
  activeLabel: {
    color: colors.text,
    fontWeight: '600',
  },
});
