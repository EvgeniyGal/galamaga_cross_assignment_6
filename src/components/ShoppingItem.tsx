import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {ShoppingItemData} from '../types/models';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  item: ShoppingItemData;
};

export function ShoppingItem({item}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.amount}>{item.amount}</Text>
      </View>
      <Text style={styles.price}>{item.price} ₴</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  info: {gap: spacing.xs},
  name: {...typography.bodyMedium, color: colors.text},
  amount: {...typography.caption, color: colors.textMuted},
  price: {...typography.bodyMedium, color: colors.text},
});
