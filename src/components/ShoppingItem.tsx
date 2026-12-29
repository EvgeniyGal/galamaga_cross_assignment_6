import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../context/ThemeContext';
import {ShoppingItemData} from '../types/models';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  item: ShoppingItemData;
};

export function ShoppingItem({item}: Props) {
  const {colors} = useTheme();

  return (
    <View
      style={[
        styles.row,
        {backgroundColor: colors.surface, borderColor: colors.border},
      ]}>
      <View style={styles.info}>
        <Text style={[styles.name, {color: colors.text}]}>{item.name}</Text>
        <Text style={[styles.amount, {color: colors.textMuted}]}>{item.amount}</Text>
      </View>
      <Text style={[styles.price, {color: colors.text}]}>{item.price} ₴</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: radii.md,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
  },
  info: {gap: spacing.xs},
  name: {...typography.bodyMedium},
  amount: {...typography.caption},
  price: {...typography.bodyMedium},
});
