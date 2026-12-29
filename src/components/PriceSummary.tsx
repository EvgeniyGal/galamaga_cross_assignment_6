import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  itemsCount: number;
  itemsTotal: number;
  deliveryFee: number;
};

export function PriceSummary({itemsCount, itemsTotal, deliveryFee}: Props) {
  const total = itemsTotal + deliveryFee;
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.label}>Товари: {itemsCount} шт</Text>
        <Text style={styles.value}>{itemsTotal} ₴</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Доставка</Text>
        <Text style={styles.value}>{deliveryFee} ₴</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.totalLabel}>Разом</Text>
        <Text style={styles.totalValue}>{total} ₴</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {gap: spacing.sm},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {...typography.body, color: colors.textMuted},
  value: {...typography.body, color: colors.text},
  totalLabel: {...typography.title, color: colors.text},
  totalValue: {...typography.h2, color: colors.primary},
});
