import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';
import {radii, spacing} from '../theme/spacing';
import {typography} from '../theme/typography';

type Props = {
  minutes: number;
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
};

export function MacroRow({minutes, calories, protein, fat, carbs}: Props) {
  const hasMacros = protein > 0 || fat > 0 || carbs > 0;

  return (
    <View style={styles.wrap}>
      <Text style={styles.meta}>
        {minutes} хв · {calories} ккал/порц
      </Text>
      {hasMacros ? (
        <View style={styles.tags}>
          <Text style={styles.tag}>Б {protein} г</Text>
          <Text style={styles.tag}>Ж {fat} г</Text>
          <Text style={styles.tag}>В {carbs} г</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {gap: spacing.sm},
  meta: {...typography.caption, color: colors.textMuted},
  tags: {flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap'},
  tag: {
    ...typography.caption,
    color: colors.success,
    backgroundColor: colors.successSoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
});
